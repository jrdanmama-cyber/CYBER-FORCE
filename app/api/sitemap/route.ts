import { NextResponse } from 'next/server';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://cyberforce.vercel.app';

const STATIC_ROUTES = [
  { path: '/',               priority: '1.0', changefreq: 'weekly' },
  { path: '/about',          priority: '0.9', changefreq: 'monthly' },
  { path: '/services',       priority: '0.9', changefreq: 'weekly' },
  { path: '/contact',        priority: '0.7', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.5', changefreq: 'yearly' },
  { path: '/terms',          priority: '0.5', changefreq: 'yearly' },
];

export async function GET() {
  const today = new Date().toISOString().split('T')[0];

  const urls = STATIC_ROUTES.map(
    ({ path, priority, changefreq }) => `
  <url>
    <loc>${BASE_URL}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  ).join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate',
    },
  });
}
