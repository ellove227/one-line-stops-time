import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(resolve(root, "line.txt"), "utf8").replace(/[\r\n]+$/, "");
const dest = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dest, { recursive: true });
writeFileSync(resolve(dest, "entry.txt"), text + "\n");
console.log(text);
