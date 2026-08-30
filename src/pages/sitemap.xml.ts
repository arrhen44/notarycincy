import { allServices } from '../data/services';
import { blogPosts, business, locations, servicePages } from '../data/site';

const urls = [
 '',
 'llms.txt',
 'llms-full.txt',
 'llms/notarycincy-overview.md',
 'llms/pricing-and-booking.md',
 'llms/services.md',
 'llms/service-areas.md',
 'llms/faq.md',
 'llms/aeo-strategy.md',
 'blog',
 'services',
 ...allServices.map((service) => `services/${service.slug}`),
 ...servicePages.map((page) => page.slug),
 ...locations.map((location) => `locations/${location.slug}`),
 ...blogPosts.map((post) => `blog/${post.slug}`),
];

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
