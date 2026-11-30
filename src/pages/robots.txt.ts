// robots.txt. Crawling is allowed in every build so search engines can read each page's own
// tag: staging pages say noindex (Base.astro), so the pages.dev address stays out of results.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://jonahking.com');
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', base).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
