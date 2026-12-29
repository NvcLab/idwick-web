import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localesDir = path.resolve(__dirname, '..', 'src', 'i18n', 'locales');

function flatten(obj, prefix = '', out = new Map()) {
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => flatten(item, `${prefix}[${idx}]`, out));
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${key}` : key;
      flatten(value, next, out);
    }
    return out;
  }
  out.set(prefix, obj);
  return out;
}

function extractPlaceholders(value) {
  if (typeof value !== 'string') return [];
  return [...value.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]).sort();
}

const en = JSON.parse(readFileSync(path.join(localesDir, 'en.json'), 'utf8'));
const ru = JSON.parse(readFileSync(path.join(localesDir, 'ru.json'), 'utf8'));

const enMap = flatten(en);
const ruMap = flatten(ru);

const errors = [];

for (const [key, val] of enMap.entries()) {
  if (!ruMap.has(key)) {
    errors.push(`Missing key in ru.json: ${key}`);
    continue;
  }
  if (typeof val !== 'string' || val.trim() === '') {
    errors.push(`Empty or non-string value in en.json: ${key}`);
  }
  const ruVal = ruMap.get(key);
  if (typeof ruVal !== 'string' || ruVal.trim() === '') {
    errors.push(`Empty or non-string value in ru.json: ${key}`);
  }
  const enPh = extractPlaceholders(val).join(',');
  const ruPh = extractPlaceholders(ruVal).join(',');
  if (enPh !== ruPh) {
    errors.push(`Placeholder mismatch for ${key}: en=[${enPh}] vs ru=[${ruPh}]`);
  }
}

for (const key of ruMap.keys()) {
  if (!enMap.has(key)) {
    errors.push(`Extra key in ru.json not present in en.json: ${key}`);
  }
}

if (errors.length > 0) {
  console.error('i18n check failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`i18n check passed: ${enMap.size} keys matched across en.json and ru.json.`);
