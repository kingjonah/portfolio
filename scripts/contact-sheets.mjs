// Makes one contact sheet per folder of images, for reviewing image quality quickly.
// Usage: node scripts/contact-sheets.mjs <images-root> <out-dir>
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const [root, out] = process.argv.slice(2);
const CELL = 360, PAD = 8, COLS = 4, LABEL = 22;
fs.mkdirSync(out, { recursive: true });

for (const dir of fs.readdirSync(root)) {
  const full = path.join(root, dir);
  if (!fs.statSync(full).isDirectory()) continue;
  const only = process.argv[4];
  if (only && !dir.includes(only)) continue;
  const files = fs.readdirSync(full, { recursive: true }).map(String)
    .filter((f) => /\.(jpe?g|png|webp|gif|tiff?)$/i.test(f)).sort();
  if (!files.length) continue;
  const rows = Math.ceil(files.length / COLS);
  const W = COLS * (CELL + PAD) + PAD;
  const H = rows * (CELL + LABEL + PAD) + PAD;
  const layers = [];
  for (const [i, f] of files.entries()) {
    const x = PAD + (i % COLS) * (CELL + PAD);
    const y = PAD + Math.floor(i / COLS) * (CELL + LABEL + PAD);
    try {
      const img = sharp(path.join(full, f));
      const meta = await img.metadata();
      const buf = await img.resize(CELL, CELL, { fit: 'inside' }).flatten({ background: '#444' }).png().toBuffer();
      layers.push({ input: buf, left: x, top: y });
      const text = `${i + 1}. ${path.basename(f).slice(0, 28)} ${meta.width}x${meta.height}`.replace(/[&<>]/g, '');
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${CELL}" height="${LABEL}"><text x="0" y="15" font-family="Arial" font-size="12" fill="#fff">${text}</text></svg>`;
      layers.push({ input: Buffer.from(svg), left: x, top: y + CELL + 2 });
    } catch (e) {
      console.log('skip', dir, f, e.message);
    }
  }
  await sharp({ create: { width: W, height: H, channels: 3, background: '#191919' } })
    .composite(layers).jpeg({ quality: 80 }).toFile(path.join(out, dir + '.jpg'));
  console.log(dir, files.length);
}
