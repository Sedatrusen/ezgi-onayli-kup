import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ALLOW_INDEXING, SITE_CONFIG, buildCanonicalUrl } from '../config/site';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  canonicalPath?: string;
  type?: 'website' | 'article' | 'profile';
  image?: string;
  noindex?: boolean;
  keywords?: string;
  publishedTime?: string;
  schemas?: Record<string, unknown>[];
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  path = '/',
  canonicalPath,
  type = 'website',
  image,
  noindex = false,
  keywords,
  publishedTime,
  schemas = [],
}) => {
  const canonicalUrl = buildCanonicalUrl(canonicalPath ?? path);
  const resolvedImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_CONFIG.siteUrl}${image.startsWith('/') ? '' : '/'}${image}`
    : SITE_CONFIG.defaultOgImage;

  const serializedSchemas = JSON.stringify(schemas);
  const isServer = typeof window === 'undefined';

  // Manage JSON-LD cleanly in <head> on client navigation (never duplicate in <main>)
  useEffect(() => {
    const existing = document.head.querySelectorAll('script[type="application/ld+json"]');
    existing.forEach((el) => el.remove());

    const parsedSchemas = JSON.parse(serializedSchemas) as Record<string, unknown>[];
    const inserted: HTMLScriptElement[] = [];

    for (const schema of parsedSchemas) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
      inserted.push(script);
    }

    return () => {
      inserted.forEach((el) => el.remove());
    };
  }, [serializedSchemas]);

  return (
    <Helmet>
      <html lang={SITE_CONFIG.language} />
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content={
          !ALLOW_INDEXING || noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <link rel="canonical" href={canonicalUrl} />
      <link
        rel="alternate"
        type="application/rss+xml"
        title={`${SITE_CONFIG.brandName} — Beslenme Rehberi RSS`}
        href={`${SITE_CONFIG.siteUrl}/rss.xml`}
      />
      <link
        rel="alternate"
        type="text/plain"
        title={`${SITE_CONFIG.brandName} — LLM Context`}
        href={`${SITE_CONFIG.siteUrl}/llms.txt`}
      />

      {/* Local SEO Geo Tags (Yalova) */}
      <meta name="geo.region" content={SITE_CONFIG.geo.region} />
      <meta name="geo.placename" content={SITE_CONFIG.geo.placename} />
      <meta
        name="geo.position"
        content={`${SITE_CONFIG.geo.latitude};${SITE_CONFIG.geo.longitude}`}
      />
      <meta
        name="ICBM"
        content={`${SITE_CONFIG.geo.latitude}, ${SITE_CONFIG.geo.longitude}`}
      />

      {/* Open Graph */}
      <meta property="og:locale" content={SITE_CONFIG.locale} />
      <meta property="og:site_name" content={SITE_CONFIG.brandName} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:image:alt" content={title} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedImage} />

      {/* Emit JSON-LD in JSX only during SSR pre-rendering; client manages it in <head> via useEffect */}
      {isServer &&
        schemas.map((schema, index) => (
          <script key={index} type="application/ld+json">
            {JSON.stringify(schema)}
          </script>
        ))}
    </Helmet>
  );
};
