import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const name of readdirSync(INPUT)) {
  writeFileSync(join(OUTPUT, name.replace('.in', '.out')), readFileSync(join(INPUT, name), 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
}
