import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync('/input')) {
  const bytes = readFileSync('/input/' + file);
  for (const i in bytes) {
    const code = bytes[i] | 32;
    if (code > 96 && code < 123) bytes[i] ^= 32;
  }
  writeFileSync('/output/' + file.slice(0, -2) + 'out', bytes);
}
