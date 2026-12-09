import type { APIRoute } from 'astro';

const pages = import.meta.glob('./**/*.astro');

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://xn--02-glchq4agm.xn--p1ai');
  const urls = Object.keys(pages)
    .map((p) => p.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, ''))
    .filter((p) => !p.includes('strahovanie'))
    .map((p) => new URL(p ? `/${p}/` : '/', base).href)
    .sort();
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
