import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const value of readdirSync('/input')) {
  const lines = readFileSync('/input/' + value);
  for (let number in lines)
    if ((lines[number] | 32) - 97 >>> 0 < 26) lines[number] ^= 32;
  writeFileSync('/output/' + value.slice(0, -2) + 'out', lines);
}
