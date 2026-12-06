import type { APIRoute } from 'astro';

const paths = ['/', '/origins', '/nutrition', '/hydropathy', '/composition', '/practice', '/planner'];

export const GET: APIRoute = ({ site, url }) => {
  const origin = (site ?? url).origin;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${new URL(path, origin).href}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
