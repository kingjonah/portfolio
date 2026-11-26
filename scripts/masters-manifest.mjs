// Lists every file in a masters folder with pixel size, without copying anything.
// Usage: node scripts/masters-manifest.mjs "<masters-root>" <out.json>
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const [root, out] = process.argv.slice(2);
const items = [];
async function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) { await walk(full); continue; }
    const rel = path.relative(root, full).split(path.sep).join('/');
    const ext = path.extname(name).toLowerCase().slice(1);
    const item = { path: rel, folder: rel.split('/')[0], ext, bytes: st.size };
    if (['jpg', 'jpeg', 'png', 'tif', 'tiff', 'webp', 'gif'].includes(ext)) {
      try {
        const m = await sharp(full, { limitInputPixels: false }).metadata();
        item.width = m.width; item.height = m.height;
        item.longEdge = Math.max(m.width, m.height);
      } catch (e) { item.error = e.message.slice(0, 80); }
    }
    items.push(item);
  }
}
await walk(root);
fs.writeFileSync(out, JSON.stringify({ root, generated: new Date().toISOString().slice(0, 10), items }, null, 1));
const by = {};
for (const i of items) {
  const b = (by[i.folder] ??= { files: 0, images: 0, over2000: 0, over3000: 0, video: 0 });
  b.files++;
  if (i.longEdge) { b.images++; if (i.longEdge >= 2000) b.over2000++; if (i.longEdge >= 3000) b.over3000++; }
  if (['mp4', 'mov'].includes(i.ext)) b.video++;
}
console.table(by);
