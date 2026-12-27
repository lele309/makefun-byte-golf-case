const fs = require("node:fs");

const fileName = fs.readdirSync("/input")[0];
let text = fs.readFileSync("/input/" + fileName, "utf8");
text = text.replace(/[a-zA-Z]/g, (letter) =>
  letter === letter.toLowerCase()
    ? letter.toUpperCase()
    : letter.toLowerCase(),
);
fs.writeFileSync("/output/" + fileName.replace(/\.in$/, ".out"), text);
