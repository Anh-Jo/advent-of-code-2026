import { readdir } from "node:fs/promises";

const days = (await readdir("."))
  .map((name) => Number(name.match(/^day-(\d+)$/)?.[1]))
  .filter(Boolean);
const day = Number(process.argv[2]) || Math.max(0, ...days) + 1;
const file = `day-${day}/index.ts`;

if (await Bun.file(file).exists()) throw new Error(`${file} existe déjà`);

await Bun.write(file, "const input = ``;\n");
console.log(file);
