import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { AppRoutes } from './App';
import { blogPosts } from './data/posts';
import { ALLOW_INDEXING, SITE_URL, SITE_CONFIG, YALOVA_FAQS, buildCanonicalUrl } from './config/site';

export interface SitemapRoute {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  lastmod?: string;
}

export const SITEMAP_ROUTES: SitemapRoute[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/hakkimda', changefreq: 'monthly', priority: '0.9' },
  { path: '/danismanlik', changefreq: 'monthly', priority: '0.9' },
  { path: '/online-danismanlik', changefreq: 'monthly', priority: '0.9' },
  { path: '/iletisim', changefreq: 'monthly', priority: '0.9' },
  { path: '/akademi', changefreq: 'weekly', priority: '0.8' },
  { path: '/beslenme-rehberi', changefreq: 'weekly', priority: '0.8' },
  ...blogPosts.map((post) => ({
    path: `/beslenme-rehberi/${post.slug}`,
    changefreq: 'monthly' as const,
    priority: '0.7',
    lastmod: post.updatedAt || post.publishedAt,
  })),
  { path: '/kvkk', changefreq: 'monthly', priority: '0.3' },
];

export const EXTRA_PRERENDER_ROUTES = ['/gizlilik', '/cerez'];

export { ALLOW_INDEXING, SITE_URL, SITE_CONFIG, YALOVA_FAQS, blogPosts, buildCanonicalUrl };

export function render(routePath: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const fullLocation = routePath === '/' ? `${baseUrl}/` : `${baseUrl}${routePath}`;

  const html = renderToString(
    createElement(
      HelmetProvider,
      { context: helmetContext },
      createElement(
        StaticRouter,
        { basename: baseUrl || '/', location: fullLocation },
        createElement(AppRoutes)
      )
    )
  );

  const { helmet } = helmetContext;
  const headTags = helmet
    ? [
        helmet.title.toString(),
        helmet.meta.toString(),
        helmet.link.toString(),
        helmet.script.toString(),
      ]
        .filter(Boolean)
        .join('\n    ')
    : '';

  return { html, headTags };
}
