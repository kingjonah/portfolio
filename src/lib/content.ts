import { getCollection, type CollectionEntry } from 'astro:content';

type Entry = CollectionEntry<'projects'>;

// Drafts show on staging and in dev. Set PUBLIC_LIVE=true for the launch build:
// nothing marked draft is built then.
const live = import.meta.env.PUBLIC_LIVE === 'true';
const visible = (e: Entry) => !(live && e.data.draft);

const folderOf = (id: string) => id.split('/')[0];
const fileOf = (id: string) => id.split('/').slice(1).join('/') || 'index';

export async function getProjects() {
  const all = (await getCollection('projects')).filter(visible);
  const projects = all.filter((e) => e.data.kind === 'project' && !e.data.hold);
  // Jonah, 27 November 2026: the feed runs chronologically, newest first, by the year a project began.
  // Same year: ongoing projects first, then `order`.
  return projects
    .map((p) => ({ slug: folderOf(p.id), entry: p, data: p.data as Extract<Entry['data'], { kind: 'project' }> }))
    .sort(
      (a, b) =>
        b.data.yearStart - a.data.yearStart ||
        Number(b.data.ongoing) - Number(a.data.ongoing) ||
        a.data.order - b.data.order,
    );
}

export async function getParts(projectSlug: string) {
  const all = (await getCollection('projects')).filter(visible);
  return all
    .filter((e) => e.data.kind === 'part' && folderOf(e.id) === projectSlug)
    .map((e) => ({ slug: fileOf(e.id), entry: e, data: e.data as Extract<Entry['data'], { kind: 'part' }> }))
    .sort((a, b) => a.data.order - b.data.order);
}

export function years(d: { yearStart: number; yearEnd?: number; ongoing?: boolean }) {
  if (d.ongoing) return `${d.yearStart}, ongoing`;
  if (d.yearEnd && d.yearEnd !== d.yearStart) return `${d.yearStart} to ${d.yearEnd}`;
  return String(d.yearStart);
}

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
