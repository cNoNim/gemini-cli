/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// ES module equivalent of __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const seaDir = path.join(distDir, 'sea');
const seaExePath = path.join(seaDir, 'gemini');
const blobPath = path.join(distDir, 'sea', 'sea-gemini.blob');
const seaConfigPath = path.join(rootDir, 'sea-config.json');

// 1. Prepare directories
fs.mkdirSync(distDir, { recursive: true });
fs.mkdirSync(seaDir, { recursive: true });

// 2. Generate the blob
console.log('Generating SEA blob...');
execSync(`node --experimental-sea-config ${seaConfigPath}`, { stdio: 'inherit' });

// 3. Copy the node executable
console.log(`Copying node executable to ${seaExePath}...`);
fs.copyFileSync(process.execPath, seaExePath);

// 4. Make the copied executable writable and executable
fs.chmodSync(seaExePath, 0o755);

// 5. Run postject
console.log('Injecting blob into the executable...');
execSync(`npx postject ${seaExePath} NODE_SEA_BLOB ${blobPath} --sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2`, { stdio: 'inherit' });

console.log(`\nSuccessfully created SEA executable at ${seaExePath}`);