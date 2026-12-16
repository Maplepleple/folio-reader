import { cp, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const webOutput = resolve(projectRoot, "www");

await mkdir(webOutput, { recursive: true });

for (const file of ["index.html", "styles.css", "app.js"]) {
  await cp(resolve(projectRoot, file), resolve(webOutput, file));
}
