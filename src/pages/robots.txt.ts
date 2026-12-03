// robots.txt. Crawling is allowed everywhere and points to the sitemap. The site is live
// (PUBLIC_LIVE=true); the pages.dev copy is kept out of results by public/_headers instead.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://jonahking.com');
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', base).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
