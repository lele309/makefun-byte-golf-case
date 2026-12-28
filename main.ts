import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const value of readdirSync('/input')) {
    writeFileSync('/output/' + value.slice(0, -2) + 'out', readFileSync('/input/' + value).map(result=> ((result|32)-97>>>0<26)*32^result));
}
