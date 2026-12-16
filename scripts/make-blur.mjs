// Builds src/lib/blur.json: a tiny inline preview for every photo the site uses.
// Run again after adding photos to src/lib/data.ts:  npm run blur
import { readFile, readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const tiny = async (input) =>
  "data:image/webp;base64," + (await sharp(input).resize(16).webp({ quality: 40 }).toBuffer()).toString("base64");

const sources = (await readdir("src", { recursive: true })).filter((f) => /\.tsx?$/.test(f));
const ids = new Set();
for (const f of sources) {
  for (const m of (await readFile(`src/${f}`, "utf8")).matchAll(/img\("([\w-]+)"/g)) ids.add(m[1]);
}

const out = {};
for (const id of [...ids].sort()) {
  const res = await fetch(`https://images.unsplash.com/photo-${id}?w=64&q=60&fm=jpg`);
  if (!res.ok) throw new Error(`Photo ${id} failed to download: HTTP ${res.status}`);
  out[id] = await tiny(Buffer.from(await res.arrayBuffer()));
}
for (const name of ["raja-ampat", "fanjingshan", "vevey", "skadar", "testimonial"]) {
  out[`/images/${name}.png`] = await tiny(`public/images/${name}.png`);
}

await writeFile("src/lib/blur.json", JSON.stringify(out, null, 2) + "\n");
console.log(`Wrote ${Object.keys(out).length} previews`);
