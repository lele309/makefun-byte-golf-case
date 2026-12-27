const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
for (const i in data) {
  const code = data[i] | 32;
  if (code > 96 && code < 123) data[i] ^= 32;
}
fs.writeFileSync("/output/" + name.replace(".in", ".out"), data);
