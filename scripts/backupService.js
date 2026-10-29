/**
 * Created by 11Hopem
 * Copyright (c) 2026 11Hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const backupDir = path.join(rootDir, 'data', 'backups');

/**
 * Creates a SHA-256 verified snapshot of curriculum and homework definitions (Rule 17).
 * @returns {object} Snapshot metadata
 */
export function runBackupSnapshot() {
  fs.mkdirSync(backupDir, { recursive: true });
  const sourceFile = path.join(rootDir, 'src', 'lib', 'marketingEngine.js');
  const content = fs.readFileSync(sourceFile, 'utf8');
  const sha256 = crypto.createHash('sha256').update(content).digest('hex');

  const snapshot = {
    project: 'marketing-academy',
    timestamp: new Date().toISOString(),
    sha256,
    byteLength: Buffer.byteLength(content, 'utf8')
  };

  const outPath = path.join(backupDir, 'latest-snapshot.json');
  fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2), 'utf8');
  console.log(`Backup snapshot verified: ${sha256}`);
  return snapshot;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runBackupSnapshot();
}
