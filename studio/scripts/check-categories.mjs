// Fails if the Studio's category list and the site's (web/lib/site.ts) differ.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const site = fs.readFileSync(path.join(root, "web/lib/site.ts"), "utf8");
const studio = fs.readFileSync(path.join(root, "studio/schemaTypes/categories.ts"), "utf8");
const siteCats = [...site.matchAll(/^\s+"?([a-z-]+)"?: \{\n\s+label: "([^"]+)"/gm)].map((m) => `${m[1]}=${m[2]}`);
const studioCats = [...studio.matchAll(/value: "([a-z-]+)", title: "([^"]+)"/g)].map((m) => `${m[1]}=${m[2]}`);
const a = JSON.stringify(siteCats), b = JSON.stringify(studioCats);
if (a !== b) {
  console.error("Category lists differ.\nsite:   " + a + "\nstudio: " + b);
  process.exit(1);
}
console.log(`categories match (${siteCats.length})`);
