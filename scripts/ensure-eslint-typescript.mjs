import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// typescript-eslint still peers TypeScript < 6.1. The app compiles with
// TypeScript 7, so ESLint needs its own TypeScript 6 for the parser.
// Install that copy in an empty folder. Running npm install inside
// typescript-eslint also installs that package's dev dependencies.
const typescriptVersion = '6.0.3';
const destinations = [
  path.resolve('node_modules/eslint-config-next/node_modules/typescript-eslint/node_modules/typescript'),
  // Hoisted ts-api-utils resolves `typescript` from the repo root, which is
  // TypeScript 7. Give it the same 6.x copy the parser uses.
  path.resolve('node_modules/ts-api-utils/node_modules/typescript'),
];

function installedVersion(directory) {
  try {
    return JSON.parse(fs.readFileSync(path.join(directory, 'package.json'), 'utf8')).version;
  } catch {
    return '';
  }
}

if (destinations.every((directory) => installedVersion(directory).startsWith('6.'))) process.exit(0);

if (!fs.existsSync(path.dirname(destinations[0]))) {
  console.error('typescript-eslint is not installed. Run npm install first.');
  process.exit(1);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kirkco-ts6-'));
try {
  fs.writeFileSync(path.join(tmp, 'package.json'), JSON.stringify({ private: true }));
  execSync(`npm install typescript@${typescriptVersion} --no-save --no-package-lock --ignore-scripts`, {
    cwd: tmp,
    stdio: 'inherit',
  });
  const source = path.join(tmp, 'node_modules', 'typescript');
  for (const destination of destinations) {
    if (installedVersion(destination).startsWith('6.')) continue;
    fs.rmSync(destination, { recursive: true, force: true });
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.cpSync(source, destination, { recursive: true });
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
