// Builds src/ into dist/: static files that any web server can host.
import { build } from "esbuild";
import * as sass from "sass";
import rtlcss from "rtlcss";
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist");
await build({ entryPoints: ["src/js/main.js"], outfile: "dist/app.js", bundle: true, format: "esm", target: "es2022", minify: true });

const { css } = sass.compile("src/sass/app.scss", {
    loadPaths: ["node_modules"], style: "compressed", quietDeps: true, silenceDeprecations: ["import"]
});
await writeFile("dist/app.css", css);
await writeFile("dist/app.rtl.css", rtlcss.process(css));
for (const f of ["index.html", "manifest.webmanifest"]) await cp(`src/${f}`, `dist/${f}`);
await cp("src/icons", "dist/icons", { recursive: true });

// The cache name is a hash of every shipped byte, so a changed build always replaces the old one.
const files = (await readdir("dist", { recursive: true, withFileTypes: true }))
    .filter(f => f.isFile())
    .map(f => `${f.parentPath}/${f.name}`.replaceAll("\\", "/").replace(/^dist\//, ""))
    .sort();
const sw = await readFile("src/sw.js", "utf8");
const hash = createHash("sha256").update(sw);
for (const f of files) hash.update(await readFile(`dist/${f}`));
await writeFile("dist/sw.js", sw
    .replace("notes-__VERSION__", `notes-${hash.digest("hex").slice(0, 8)}`)
    .replace("= __ASSETS__", `= ${JSON.stringify(["./", ...files])}`));
console.log(`Built dist/ (${files.length + 1} files)`);
