import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Empty-target PDFs in redirect_map.csv. These routes return 410 instead of redirecting. */
export const removedFiles = {
  files: [
    'kirkco-robot-automation.pdf',
    'CompositesBrochure.pdf',
    'Eldo-Mix-101.pdf',
    'Eldo-Mix-401.pdf',
  ],
  pdf: [
    'Automotive_EN.pdf',
    'Vehicle_Manufacturing_EN.pdf',
    'Automotive_Headlamps_EN.pdf',
    'Domestic Aplliances _EN.pdf',
  ],
};

const csvPath = join(dirname(fileURLToPath(import.meta.url)), '../../redirect_map.csv');

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (char === '"') {
        quoted = false;
      } else {
        cur += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ',') {
      row.push(cur);
      cur = '';
    } else if (char === '\n') {
      row.push(cur);
      rows.push(row);
      row = [];
      cur = '';
    } else if (char !== '\r') {
      cur += char;
    }
  }
  if (cur || row.length) {
    row.push(cur);
    rows.push(row);
  }
  return rows;
}

/** Site path, with a query string when the target has one. Trailing slashes are dropped. */
function toPath(url) {
  const parsed = new URL(url.trim());
  let path = decodeURIComponent(parsed.pathname);
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path + parsed.search;
}

/** path-to-regexp treats these as syntax. A literal in `source` has to be escaped. */
function escapeSource(path) {
  return path.replace(/[()+*?{}:]/g, '\\$&');
}

function removedPathSet() {
  return new Set([
    ...removedFiles.files.map((file) => `/files/${file}`),
    ...removedFiles.pdf.map((file) => `/pdf/${file}`),
  ]);
}

export function isRemovedFile(folder, file) {
  const names = removedFiles[folder];
  return Boolean(names?.includes(file));
}

export function legacyRedirects() {
  const text = readFileSync(csvPath, 'utf8').replace(/^\uFEFF/, '');
  const data = parseCsv(text)
    .slice(1)
    .filter((row) => row.some((cell) => cell.trim()));
  const expectedGone = removedPathSet();
  const seenGone = new Set();
  const seenSource = new Set();
  const rules = [];

  for (const [oldUrl, target] of data) {
    const sourcePath = toPath(oldUrl).split('?')[0];
    if (!target?.trim()) {
      seenGone.add(sourcePath);
      continue;
    }
    if (seenSource.has(sourcePath)) continue;
    seenSource.add(sourcePath);
    rules.push({
      source: escapeSource(sourcePath),
      destination: toPath(target),
      permanent: true,
    });
  }

  const missing = [...expectedGone].filter((path) => !seenGone.has(path));
  const extra = [...seenGone].filter((path) => !expectedGone.has(path));
  if (missing.length || extra.length) {
    throw new Error(
      `redirect_map.csv gone PDFs do not match removedFiles. missing=${missing.join(', ')} extra=${extra.join(', ')}`,
    );
  }

  return rules;
}
