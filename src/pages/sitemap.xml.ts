// The sitemap: the home page and every project page that is built. Held projects stay out
// (getProjects leaves them out), and in the launch build so do drafts.
import type { APIRoute } from 'astro';
import { getProjects } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://jonahking.com');
  const urls = ['/', ...(await getProjects()).map((p) => `/work/${p.slug}/`)].map((path) => new URL(path, base).href);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
