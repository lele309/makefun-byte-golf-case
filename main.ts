import { readdirSync, readFileSync, writeFileSync } from "node:fs";

for (const name of readdirSync("/input")) {
  const text = readFileSync("/input/" + name, "utf8");
  const answer = text.replace(/[a-zA-Z]/g, letter => letter <= "Z" ? letter.toLowerCase() : letter.toUpperCase());
  writeFileSync("/output/" + name.replace(".in", ".out"), answer);
}
