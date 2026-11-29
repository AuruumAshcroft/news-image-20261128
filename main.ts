// Entry program for make.fun news-image-20261128.
// It places the front-page image stored beside it into the output
// directory as entry.png. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Node 22, standard library only. The file is copied byte for byte,
// so repeated runs always produce identical output.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });

// Validate the PNG header before copying: the entry must be the
// 1024x1024 front page this program was built for. A wrong file
// (truncated download, wrong image) fails loudly here instead of
// silently shipping a bad entry.
const bytes = readFileSync(source);
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error('entry.png is not a PNG file (bad signature)');
}
if (bytes.length < 25 || bytes.toString('ascii', 12, 16) !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}

const target = join(targetDir, 'entry.png');
copyFileSync(source, target);
const size = statSync(target).size;
if (size > 1048576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate limit`);
}
const sha256 = createHash('sha256').update(bytes).digest('hex');
console.log(`entry.png -> ${target} (${size} bytes, sha256 ${sha256})`);
