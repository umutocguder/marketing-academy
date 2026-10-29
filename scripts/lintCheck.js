/**
 * Created by 11Hopem
 * Copyright (c) 2026 11Hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const filesToCheck = [
  'src/lib/marketingEngine.js',
  'src/telemetry/firebaseLogger.js',
  'src/app.js',
  'scripts/backupService.js',
  'scripts/build.js',
  'scripts/lintCheck.js',
  'tests/marketingEngine.test.js'
];

let hasErrors = false;

for (const relativePath of filesToCheck) {
  const fullPath = path.join(rootDir, relativePath);
  if (!fs.existsSync(fullPath)) {
    console.error(`Missing required file: ${relativePath}`);
    hasErrors = true;
    continue;
  }

  const content = fs.readFileSync(fullPath, 'utf8');

  if (!content.includes('Created by 11Hopem')) {
    console.error(`Missing 11Hopem header in: ${relativePath}`);
    hasErrors = true;
  }

  const forbiddenSuffix = ['Software', 'Ltd.'].join(' ');
  if (content.includes(forbiddenSuffix)) {
    console.error(`Forbidden corporate suffix found in: ${relativePath}`);
    hasErrors = true;
  }

  // Ensure code comments do not contain Turkish characters
  const commentLines = content.split('\n').filter((line) => {
    const trimmed = line.trim();
    return trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*');
  });

  const turkishCharsRegex = /[çğıöşüÇĞİÖŞÜ]/;
  for (const commentLine of commentLines) {
    if (turkishCharsRegex.test(commentLine)) {
      console.error(`Turkish character found in code comment (${relativePath}): ${commentLine}`);
      hasErrors = true;
    }
  }
}

if (hasErrors) {
  process.exit(1);
}

console.log('Static analysis passed: 0 warnings, 0 errors.');
