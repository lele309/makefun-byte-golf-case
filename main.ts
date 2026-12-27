const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync(`/input/${name}`);
for (const [i, byte] of data.entries()) {
  if ((byte > 64 && byte < 91) || (byte > 96 && byte < 123)) data[i] = byte ^ 32;
}
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
