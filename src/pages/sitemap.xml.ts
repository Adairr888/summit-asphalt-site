import type { APIRoute } from 'astro';
import { towns } from '../data/towns';

const pages = ['/', '/services/', '/service-areas/', ...towns.map((t) => `/service-areas/${t.slug}/`), '/about/', '/contact/', '/quiz/', '/privacy/'];

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://summit-asphalt.com')).toString().replace(/\/$/, '');
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map((p) => `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
