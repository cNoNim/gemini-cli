/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { getAsset } = require('node:sea');

// 1. Create a secure temporary directory
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gemini-cli-'));

// 2. Write the main bundle to a temporary file
const mainBundlePath = path.join(tempDir, 'gemini.js');
const mainBundleContent = Buffer.from(getAsset('gemini.js'));
fs.writeFileSync(mainBundlePath, mainBundleContent);

// 3. Clean up the temporary directory on exit
process.on('exit', () => {
  fs.rmSync(tempDir, { recursive: true, force: true });
});

// 4. Import the main bundle
async function main() {
  await import('file://' + mainBundlePath);
}

main();
