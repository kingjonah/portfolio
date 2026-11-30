// Writes docs/copy-review.md: every piece of project copy, feed line, caption and alt text,
// in feed order, for Jonah to read and correct. Each editable value sits under a marker
// <!-- edit: <file>#<field> --> so edits can be applied back to the right place.
// Run: node scripts/copy-review.mjs
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const ROOT = 'src/content/projects';
const read = (file) => {
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  return { data: YAML.parse(m[1]) ?? {}, body: m[2].trim() };
};

const projects = fs.readdirSync(ROOT).map((slug) => {
  const index = read(path.join(ROOT, slug, 'index.md'));
  const parts = fs.readdirSync(path.join(ROOT, slug))
    .filter((f) => f.endsWith('.md') && f !== 'index.md')
    .map((f) => ({ file: f, ...read(path.join(ROOT, slug, f)) }))
    .sort((a, b) => (a.data.order ?? 100) - (b.data.order ?? 100));
  return { slug, ...index, parts };
});
const year = (d) => d.yearEnd ?? d.yearStart;
const feed = projects.filter((p) => !p.data.hold)
  .sort((a, b) => year(b.data) - year(a.data) || Number(!!b.data.ongoing) - Number(!!a.data.ongoing) || a.data.order - b.data.order);
const held = projects.filter((p) => p.data.hold);

const out = [];
const w = (s = '') => out.push(s);
const field = (label, ref, value) => {
  if (value === undefined || value === null || value === '') return;
  w(`**${label}**`);
  w(`<!-- edit: ${ref} -->`);
  w(Array.isArray(value) ? value.join(' / ') : String(value));
  w();
};
const body = (ref, text) => {
  if (!text) return;
  w('**Text**');
  w(`<!-- edit: ${ref}#body -->`);
  w(text);
  w(`<!-- end: ${ref}#body -->`);
  w();
};
const image = (ref, img, label) => {
  if (!img) return;
  w(`- ${label}${img.src ? ` (${path.basename(img.src)})` : ''}`);
  if (img.caption !== undefined) { w(`  - Caption <!-- edit: ${ref}.caption -->`); w(`    ${img.caption}`); }
  if (img.credit) { w(`  - Credit <!-- edit: ${ref}.credit -->`); w(`    ${img.credit}`); }
  if (img.alt) { w(`  - Alt text <!-- edit: ${ref}.alt -->`); w(`    ${img.alt}`); }
};
const video = (ref, v) => {
  w(`- Video (${path.basename(v.poster)} as poster)`);
  w(`  - Title <!-- edit: ${ref}.title -->`); w(`    ${v.title}`);
  w(`  - Poster alt text <!-- edit: ${ref}.posterAlt -->`); w(`    ${v.posterAlt}`);
};
const notes = (ref, list) => (list ?? []).forEach((n, i) => {
  const lines = n.lines.map((l) => (typeof l === 'string' ? l : l.text));
  field(`Note: ${n.label}`, `${ref}#notes[${i}]`, lines);
});
const details = (ref, d, keys) => keys.forEach(([k, label]) => field(label, `${ref}#${k}`, d[k]));

function project(p) {
  const d = p.data;
  const f = `${ROOT}/${p.slug}/index.md`;
  w(`## ${d.title}`);
  w(`Page: /work/${p.slug}/${d.hold ? ' (held back, not on the site)' : ''}`);
  w();
  w('### Home page entry');
  w();
  field('Medium line', `${f}#medium`, d.medium);
  field('Tagline', `${f}#oneLine`, d.oneLine);
  if (d.feedImage) { w('**Thumbnail**'); image(`${f}#feedImage`, d.feedImage, 'Feed image'); w(); }
  w('### Project text');
  w();
  body(f, p.body);
  if (d.tombstone) details(`${f}#tombstone`, d.tombstone, [['year', 'Year'], ['medium', 'Medium'], ['dimensions', 'Dimensions'], ['duration', 'Duration'], ['edition', 'Edition'], ['collection', 'Collection']]);
  const media = [];
  if (d.video) media.push(() => video(`${f}#video`, d.video));
  if (d.lead) media.push(() => image(`${f}#lead`, d.lead, 'Lead image'));
  (d.images ?? []).forEach((img, i) => media.push(() => image(`${f}#images[${i}]`, img, `Image ${i + 1}`)));
  if (media.length) { w('**Images**'); media.forEach((m) => m()); w(); }
  for (const part of p.parts) section(p, part);
  w('---');
  w();
}

function section(p, part) {
  const d = part.data;
  const f = `${ROOT}/${p.slug}/${part.file}`;
  w(`### Section: ${d.title}`);
  w();
  field('Title', `${f}#title`, d.title);
  field('Details line', `${f}#metaLine`, d.metaLine);
  details(f, d, [['medium', 'Medium'], ['dimensions', 'Dimensions'], ['duration', 'Duration'], ['edition', 'Edition'], ['collection', 'Collection'], ['venue', 'Venue'], ['city', 'City'], ['dates', 'Dates'], ['curator', 'Curator'], ['publication', 'Published'], ['event', 'Event']]);
  body(f, part.body);
  notes(f, d.notes);
  const media = [];
  if (d.video) media.push(() => video(`${f}#video`, d.video));
  (d.images ?? []).forEach((img, i) => media.push(() => image(`${f}#images[${i}]`, img, `Image ${i + 1}`)));
  (d.items ?? []).forEach((it, i) => media.push(() => {
    if (it.title) { w(`- Item ${i + 1} title <!-- edit: ${f}#items[${i}].title -->`); w(`    ${it.title}`); }
    if (it.text) { w(`- Item ${i + 1} text <!-- edit: ${f}#items[${i}].text -->`); w(`    ${it.text}`); }
    image(`${f}#items[${i}].image`, it.image, `Item ${i + 1} image`);
  }));
  if (media.length) { w('**Images**'); media.forEach((m) => m()); w(); }
}

w('# Copy review: project pages and home page');
w();
w(`Generated ${new Date().toISOString().slice(0, 10)} from the site files. Everything here is a draft until you approve it.`);
w();
w('## How to use this file');
w();
w('- Edit any text directly: rewrite it, correct it, or delete it.');
w('- Leave the grey `<!-- edit: ... -->` and `<!-- end: ... -->` lines in place. They tell Claude where each piece of text lives on the site.');
w('- To flag something without rewriting it, add a line starting `NOTE:` under it, for example `NOTE: check the date with the gallery`.');
w('- Text you leave untouched counts as not yet approved, unless you write `APPROVED` under a project\'s heading.');
w('- When you are done, tell Claude, and the changes will be applied to the site and shown to you before anything is published.');
w();
w('What is here, for each project in home page order: the medium line and tagline under its thumbnail, the thumbnail\'s alt text, the project text, every section\'s title, details, text and notes, and every image caption and alt text (alt text is the description read aloud to people who cannot see the image). Not included: exhibition histories, credits and press lists, which are taken from your CV and records.');
w();
w('---');
w();
feed.forEach(project);
if (held.length) {
  w('# Held back');
  w();
  w('These projects are kept off the site until you say otherwise. Their copy is here so it can be reviewed too.');
  w();
  held.forEach(project);
}
fs.writeFileSync('docs/copy-review.md', out.join('\n'));
console.log(`docs/copy-review.md: ${feed.length} projects, ${held.length} held, ${out.length} lines`);
