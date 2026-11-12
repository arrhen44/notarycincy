import { business } from '../data/site';

// Temporarily closed: only the homepage is published.
const urls = [''];

export function GET() {
 const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
 .map(
 (path) => ` <url>
 <loc>${business.url}${path ? `/${path}` : ''}</loc>
 </url>`,
 )
 .join('\n')}
</urlset>`;

 return new Response(body, {
 headers: {
 'Content-Type': 'application/xml',
 },
 });
}
