// Entry program for make.fun news-image-20261128.
// It places the front-page image stored beside it into the output
// directory as entry.png. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Node 22, standard library only. The file is copied byte for byte,
// so repeated runs always produce identical output.

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });

const target = join(targetDir, 'entry.png');
copyFileSync(source, target);
const size = statSync(target).size;
if (size > 1048576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate limit`);
}
console.log(`entry.png -> ${target} (${size} bytes)`);
