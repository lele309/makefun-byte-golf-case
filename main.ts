import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const name of readdirSync('/input')) {
  const lines = readFileSync('/input/' + name);
  for (let index in lines)
    if (((lines[index] | 32) - 97) >>> 0 < 26) lines[index] ^= 32;
  writeFileSync('/output/' + name.slice(0, - 2) + 'out', lines);
}
