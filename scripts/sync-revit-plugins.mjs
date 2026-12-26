// Sync the public Revit plugin catalogue and its user guides from the official
// BimContour/bimcontour-revit-plugins checkout.
//
// Usage:
//   node scripts/sync-revit-plugins.mjs --source ../bimcontour-revit-plugins
//   node scripts/sync-revit-plugins.mjs --source <checkout> --check
//
// `--check` compares the generated files with the committed snapshot without
// changing anything. The portal build and tests read only the committed files.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE_DIR = path.join(ROOT, 'src', 'revit-plugins');
const DATA_FILE = path.join(ROOT, 'src', 'revit-plugins.mjs');

export const PLUGIN_REPOSITORY = 'https://github.com/BimContour/bimcontour-revit-plugins';

export const revitPluginGroups = [
  {
    id: 'semantic',
    ribbon: 'SemanticModel',
    name: { ru: 'Семантическая модель', en: 'Semantic model' },
    lead: {
      ru: 'Классификация, спецификации и проверка заполнения модели.',
      en: 'Classification, schedules, and model filling validation.',
    },
  },
  {
    id: 'parameters',
    ribbon: 'Parameters',
    name: { ru: 'Параметры', en: 'Parameters' },
    lead: {
      ru: 'Заполнение и перенос параметров, работа с этажами, секциями и помещениями.',
      en: 'Filling and transferring parameters, and working with levels, sections, and rooms.',
    },
  },
  {
    id: 'model',
    ribbon: 'Model',
    name: { ru: 'Модель', en: 'Model' },
    lead: {
      ru: 'Инструменты для работы с геометрией, элементами и проверки модели.',
      en: 'Tools for geometry, model elements, and model validation.',
    },
  },
];

// Stable, human-readable URL slugs. They are shared by both language versions.
export const pluginSlugByModule = {
  AssignerClass: 'assigner-class',
  CodeSchedules: 'code-schedules',
  CurtainWallRounding: 'curtain-wall-rounding',
  Cutoff: 'cutoff',
  DuplicateFinder: 'duplicate-finder',
  ElementArea: 'element-area',
  ElementLength: 'element-length',
  ElementVolume: 'element-volume',
  FilterAssigner: 'filter-assigner',
  LevelParameter: 'level-parameter',
  LinkedElementFinder: 'linked-element-finder',
  ModelComparer: 'model-comparer',
  ModelInitializator: 'model-initializator',
  MullionMerge: 'mullion-merge',
  PanelToWall: 'panel-to-wall',
  ParameterManager: 'parameter-manager',
  ParameterValidator: 'parameter-validator',
  RailingFlip: 'railing-flip',
  RoomPurpose: 'room-purpose',
  SectionParameter: 'section-parameter',
  SmartContour: 'smart-contour',
  SmartMarks: 'smart-marks',
  StubCode: 'stub-code',
  Tep: 'tep',
  WallByFace: 'wall-by-face',
};

function fail(message) {
  throw new Error(`sync-revit-plugins: ${message}`);
}

function decodeStringLiteral(raw) {
  let value = '';
  for (let index = 0; index < raw.length; index += 1) {
    const character = raw[index];
    if (character !== '\\') {
      value += character;
      continue;
    }
    index += 1;
    const escape = raw[index];
    if (escape === 'n') value += '\n';
    else if (escape === 'r') value += '\r';
    else if (escape === 't') value += '\t';
    else if (escape === 'u') {
      value += String.fromCharCode(Number.parseInt(raw.slice(index + 1, index + 5), 16));
      index += 4;
    } else value += escape ?? '';
  }
  return value;
}

// Evaluate the small subset of C# used by plugin metadata: string literals,
// `+` concatenation, and aliases of another LocalizedText field.
function readLocalizedFields(source, module) {
  const fields = new Map();
  for (const match of source.matchAll(/private static readonly LocalizedText (\w+)\s*=/g)) {
    let quote = false;
    let escaped = false;
    let depth = 0;
    let index = match.index + match[0].length;
    const start = index;
    for (; index < source.length; index += 1) {
      const character = source[index];
      if (quote) {
        if (escaped) escaped = false;
        else if (character === '\\') escaped = true;
        else if (character === '"') quote = false;
        continue;
      }
      if (character === '"') quote = true;
      else if (character === '(') depth += 1;
      else if (character === ')') depth -= 1;
      else if (character === ';' && depth === 0) break;
    }
    if (index >= source.length) fail(`${module}: unterminated field ${match[1]}`);
    fields.set(match[1], source.slice(start, index).trim());
  }

  const resolve = (field, seen = new Set()) => {
    if (seen.has(field)) fail(`${module}: cyclic localization field ${field}`);
    seen.add(field);
    const expression = fields.get(field);
    if (!expression) return null;
    if (/^\w+$/.test(expression)) return resolve(expression, seen);
    if (!expression.startsWith('new(')) fail(`${module}: unsupported expression for ${field}`);

    let quote = false;
    let escaped = false;
    let depth = 0;
    let comma = -1;
    const innerStart = expression.indexOf('(') + 1;
    const innerEnd = expression.lastIndexOf(')');
    for (let index = innerStart; index < innerEnd; index += 1) {
      const character = expression[index];
      if (quote) {
        if (escaped) escaped = false;
        else if (character === '\\') escaped = true;
        else if (character === '"') quote = false;
        continue;
      }
      if (character === '"') quote = true;
      else if (character === '(') depth += 1;
      else if (character === ')') depth -= 1;
      else if (character === ',' && depth === 0) {
        comma = index;
        break;
      }
    }
    if (comma < 0) fail(`${module}: expected two localized strings in ${field}`);

    const evaluate = (part) => {
      const trimmed = part.trim();
      if (!trimmed.startsWith('"')) fail(`${module}: expected a string literal in ${field}`);
      let result = '';
      let index = 0;
      while (index < trimmed.length) {
        if (trimmed[index] !== '"') {
          index += 1;
          continue;
        }
        let end = index + 1;
        let localEscaped = false;
        for (; end < trimmed.length; end += 1) {
          const character = trimmed[end];
          if (localEscaped) localEscaped = false;
          else if (character === '\\') localEscaped = true;
          else if (character === '"') break;
        }
        result += decodeStringLiteral(trimmed.slice(index + 1, end));
        index = end + 1;
      }
      return result;
    };

    return [evaluate(expression.slice(innerStart, comma)), evaluate(expression.slice(comma + 1, innerEnd))];
  };

  const localized = (field) => {
    const value = resolve(field);
    if (!value) return null;
    const [ru, en] = value.map((text) => text.replace(/\s+/g, ' ').trim());
    if (!ru || !en) fail(`${module}: empty ${field}`);
    return { ru, en };
  };

  return {
    name: localized('DisplayText'),
    tagline: localized('ToolTipText'),
    description: localized('DescriptionText') ?? localized('ToolTipText'),
  };
}

function readGuide(directory, module) {
  const files = fs
    .readdirSync(directory)
    .filter((name) => name.endsWith('.md'))
    .sort((left, right) => left.localeCompare(right, 'ru', { numeric: true }));
  if (files.length === 0) fail(`${module}: docs-for-user is empty`);

  return files.map((filename, index) => {
    const raw = fs.readFileSync(path.join(directory, filename), 'utf8').replace(/\r\n?/g, '\n').trim();
    const title = raw.match(/^#\s+(.+)$/m)?.[1]?.trim();
    if (!title) fail(`${module}/${filename}: missing chapter heading`);
    const number = String(index + 1).padStart(2, '0');
    return { filename, title, raw, output: `${number}.md` };
  });
}

export function collectRevitPlugins(sourceRoot) {
  const src = path.join(sourceRoot, 'src');
  if (!fs.existsSync(src)) fail(`source checkout not found: ${sourceRoot}`);
  const commit = execFileSync('git', ['-C', sourceRoot, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const groupsByRibbon = new Map(revitPluginGroups.map((group, index) => [group.ribbon, { ...group, index }]));
  const modules = fs
    .readdirSync(src, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(src, entry.name, 'docs-for-user')))
    .map((entry) => entry.name)
    .sort();

  const pluginByModuleName = new Map(
    modules.map((moduleName) => [moduleName.replace(/^BimContour\.Revit\./, ''), { moduleName }]),
  );
  const expected = Object.keys(pluginSlugByModule).sort();
  const actual = [...pluginByModuleName.keys()].sort();
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    fail(`plugin module list changed; update pluginSlugByModule\n  expected: ${expected.join(', ')}\n  actual:   ${actual.join(', ')}`);
  }

  const plugins = modules.map((moduleName) => {
    const shortName = moduleName.replace(/^BimContour\.Revit\./, '');
    const slug = pluginSlugByModule[shortName];
    const directory = path.join(src, moduleName);
    const pluginFile = fs.readdirSync(directory).find((name) => name.endsWith('Plugin.cs'));
    if (!pluginFile) fail(`${moduleName}: Plugin.cs not found`);
    const cs = fs.readFileSync(path.join(directory, pluginFile), 'utf8');
    const ribbon = cs.match(/BimContourGroups\.(\w+)/)?.[1];
    const group = groupsByRibbon.get(ribbon);
    if (!group) fail(`${moduleName}: unsupported ribbon group ${ribbon}`);
    const icons = JSON.parse(fs.readFileSync(path.join(directory, 'icons.json'), 'utf8'));
    const icon = icons.icons?.find((item) => item.name === 'RibbonIcon')?.symbol;
    if (!icon) fail(`${moduleName}: RibbonIcon symbol not found`);
    const metadata = readLocalizedFields(cs, moduleName);
    if (!metadata.name || !metadata.tagline || !metadata.description) fail(`${moduleName}: incomplete localization`);
    const guides = readGuide(path.join(directory, 'docs-for-user'), moduleName);
    return {
      slug,
      module: moduleName,
      shortName,
      group: group.id,
      groupIndex: group.index,
      icon,
      name: metadata.name,
      tagline: metadata.tagline,
      description: metadata.description,
      guides,
    };
  });

  plugins.sort((left, right) => left.groupIndex - right.groupIndex || left.shortName.localeCompare(right.shortName));
  return { commit, plugins };
}

function renderDataFile(commit, plugins) {
  const records = plugins.map(({ groupIndex, guides, ...plugin }) => plugin);
  return [
    '// Generated by scripts/sync-revit-plugins.mjs. Do not edit by hand.',
    '// Product names, descriptions, groups, and user guides come from the official plugin repository.',
    '',
    `export const REVIT_PLUGINS_SOURCE = ${JSON.stringify(
      {
        repository: PLUGIN_REPOSITORY,
        commit,
        synced: new Date().toISOString().slice(0, 10),
        modules: plugins.length,
        guides: plugins.reduce((total, plugin) => total + plugin.guides.length, 0),
      },
      null,
      2,
    )};`,
    '',
    `export const revitPluginGroups = ${JSON.stringify(revitPluginGroups, null, 2)};`,
    '',
    `export const revitPlugins = ${JSON.stringify(records, null, 2)};`,
    '',
    'export const revitPluginBySlug = new Map(revitPlugins.map((plugin) => [plugin.slug, plugin]));',
    '',
  ].join('\n');
}

function main() {
  const args = process.argv.slice(2);
  const sourceFlag = args.indexOf('--source');
  const source = sourceFlag >= 0 ? args[sourceFlag + 1] : process.env.BIMCONTOUR_PLUGINS_REPO;
  const check = args.includes('--check');
  if (!source) fail('pass --source <checkout of bimcontour-revit-plugins>');
  const { commit, plugins } = collectRevitPlugins(path.resolve(source));
  const data = renderDataFile(commit, plugins);
  const files = new Map([[DATA_FILE, data]]);
  for (const plugin of plugins) {
    for (const guide of plugin.guides) {
      files.set(path.join(SOURCE_DIR, plugin.slug, guide.output), `${guide.raw}\n`);
    }
  }

  if (check) {
    const existing = [];
    if (fs.existsSync(SOURCE_DIR)) {
      const walk = (directory) => {
        for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
          const full = path.join(directory, entry.name);
          if (entry.isDirectory()) walk(full);
          else if (entry.name.endsWith('.md')) existing.push(full);
        }
      };
      walk(SOURCE_DIR);
    }
    const stale = existing.filter((file) => !files.has(file));
    const changed = [...files].filter(([file, contents]) => !fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== contents);
    if (changed.length || stale.length) {
      fail(`snapshot is out of date (${changed.length} changed/missing, ${stale.length} stale). Run the sync without --check.`);
    }
    console.log(`Revit plugin snapshot is current: ${plugins.length} plugins, ${files.size - 1} guides.`);
    return;
  }

  fs.rmSync(SOURCE_DIR, { recursive: true, force: true });
  for (const [file, contents] of files) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, contents, 'utf8');
  }
  const guideCount = files.size - 1;
  console.log(`Synced ${plugins.length} Revit plugins and ${guideCount} guides from ${commit.slice(0, 7)}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
