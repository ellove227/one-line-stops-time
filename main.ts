import { readFileSync } from "node:fs";
console.log(readFileSync(new URL("./line.txt", import.meta.url), "utf8").trim());
