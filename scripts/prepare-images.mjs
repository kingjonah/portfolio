// Copies the images named in scripts/image-sources.json into src/assets/projects/<project>/,
// resized to at most 2400 px on the long edge, as high-quality JPEG with metadata stripped
// (which removes location data). Never crops. Originals are only read.
// Usage: node scripts/prepare-images.mjs [project]
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const cfg = JSON.parse(fs.readFileSync('scripts/image-sources.json', 'utf8'));
const only = process.argv[2];
const MAX = 2400;

for (const [project, files] of Object.entries(cfg.projects)) {
  if (only && only !== project) continue;
  const outDir = path.join('src/assets/projects', project);
  fs.mkdirSync(outDir, { recursive: true });
  for (const [dest, src] of Object.entries(files)) {
    const [rootKey, ...rest] = src.split(':');
    const from = path.join(cfg.roots[rootKey], rest.join(':'));
    const to = path.join(outDir, dest);
    if (fs.existsSync(to) && fs.statSync(to).mtimeMs >= fs.statSync(from).mtimeMs) continue;
    const img = sharp(from, { limitInputPixels: false }).rotate();
    const meta = await img.metadata();
    await img
      .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#191919' })
      .withMetadata({ exif: {}, icc: undefined })
      .toColourspace('srgb')
      .jpeg({ quality: 90, mozjpeg: true })
      .toFile(to);
    const out = await sharp(to).metadata();
    console.log(`${project}/${dest}  ${meta.width}x${meta.height} -> ${out.width}x${out.height}`);
  }
}
