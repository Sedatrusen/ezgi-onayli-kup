import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const ssrTempDir = path.join(rootDir, '.ssr-temp');

function tagAsPrerendered(tag) {
  return tag.replace(/^<([a-z0-9-]+)/i, '<$1 data-prerender="true"');
}

function extractHoistedHeadTags(appHtml) {
  const extracted = [];
  let cleanHtml = appHtml;

  // React 19 hoists <title>, <meta>, <link> to the start of renderToString output
  const hoistedRegex = /(?:<title>[\s\S]*?<\/title>|<(?:meta|link)\s+[^>]*?\/?>)/gi;
  const leadingMatch = cleanHtml.match(
    /^(?:\s*(?:<title>[\s\S]*?<\/title>|<(?:meta|link)\s+[^>]*?\/?>))+/i
  );
  if (leadingMatch) {
    const leadingTags = leadingMatch[0].match(hoistedRegex) || [];
    extracted.push(...leadingTags.map(tagAsPrerendered));
    cleanHtml = cleanHtml.slice(leadingMatch[0].length);
  }

  // Move all JSON-LD structured data scripts cleanly into <head>
  const jsonLdRegex = /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi;
  const jsonLdMatches = cleanHtml.match(jsonLdRegex) || [];
  if (jsonLdMatches.length > 0) {
    extracted.push(...jsonLdMatches.map(tagAsPrerendered));
    cleanHtml = cleanHtml.replace(jsonLdRegex, '');
  }

  return {
    extractedHeadTags: extracted.join('\n    '),
    cleanAppHtml: cleanHtml,
  };
}

function buildHeadHtml(template, helmetHeadTags, appHtml) {
  const { extractedHeadTags, cleanAppHtml } = extractHoistedHeadTags(appHtml);
  const combinedHead = [helmetHeadTags, extractedHeadTags].filter(Boolean).join('\n    ');

  let page = template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/i, '')
    .replace(/<meta\s+name="geo\.region"[^>]*>\s*/i, '')
    .replace(/<meta\s+name="geo\.placename"[^>]*>\s*/i, '');

  page = page.replace('</head>', `    ${combinedHead}\n  </head>`);
  page = page.replace('<div id="root"></div>', `<div id="root">${cleanAppHtml}</div>`);
  return page;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateSitemapXml(routes, buildCanonicalUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const urlEntries = routes
    .map((route) => {
      const loc = buildCanonicalUrl(route.path);
      const lastmod = route.lastmod || today;
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
}

function generateRobotsTxt(siteUrl, allowIndexing) {
  if (!allowIndexing) {
    return `# Özel domain bağlanana kadar geçici olarak indeksleme kapalıdır.
# Domain hazır olduğunda src/config/site.ts içinde ALLOW_INDEXING = true yapın.
User-agent: *
Disallow: /
`;
  }

  return `# Arama motorları ve AI Search botları için açık erişim
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
# LLM & AI Search özeti: ${siteUrl}/llms.txt
`;
}

function generateRssXml(siteConfig, posts, buildCanonicalUrl) {
  const latestDate = posts[0]?.updatedAt || posts[0]?.publishedAt || '2026-12-01';
  const lastBuildDate = new Date(`${latestDate}T09:00:00+03:00`).toUTCString();
  const items = posts
    .map((post) => {
      const link = buildCanonicalUrl(`/beslenme-rehberi/${post.slug}`);
      const pubDate = new Date(`${post.publishedAt}T09:00:00+03:00`).toUTCString();
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.brandName)} — Beslenme Rehberi</title>
    <link>${escapeXml(buildCanonicalUrl('/beslenme-rehberi'))}</link>
    <atom:link href="${escapeXml(`${siteConfig.siteUrl}/rss.xml`)}" rel="self" type="application/rss+xml" />
    <description>${escapeXml("Yalova Diyetisyen Ezgi Onaylı Küp'ten bilimsel temelli beslenme yazıları, yeme davranışı ve sürdürülebilir kilo yönetimi rehberleri.")}</description>
    <language>tr-TR</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

function generateLlmsTxt(siteConfig, posts, buildCanonicalUrl) {
  const postLinks = posts
    .map(
      (post) =>
        `- [${post.title}](${buildCanonicalUrl(`/beslenme-rehberi/${post.slug}`)}): ${post.excerpt}`
    )
    .join('\n');

  const servicesList = siteConfig.servicesCatalog
    .map((svc) => `- **${svc.name}** (${svc.area}): ${svc.description}`)
    .join('\n');

  return `# ${siteConfig.brandName} — Yalova Beslenme ve Diyet Danışmanlık Ofisi

> Yalova Merkez'de (Bağlarbaşı Mahallesi, Life 226) yüz yüze beslenme danışmanlığı ve Türkiye genelinde online diyetisyen hizmeti sunan Diyetisyen Ezgi Onaylı Küp'ün resmi web sitesi. Yaklaşım: yeme davranışında beden ve zihin bütünlüğü, yasaksız ve sürdürülebilir kilo yönetimi.

## Ofis ve İletişim Bilgileri (NAP)
- **Meslek Mensubu:** Diyetisyen ${siteConfig.personName} (${siteConfig.almaMater.name} — ${siteConfig.almaMater.department})
- **Adres:** ${siteConfig.address.streetAddress}, ${siteConfig.address.postalCode} ${siteConfig.address.addressLocality}, Türkiye
- **Hizmet Bölgeleri:** ${siteConfig.areaServed.join(', ')}
- **Telefon / WhatsApp:** ${siteConfig.phoneDisplay} (${siteConfig.whatsappUrl})
- **E-posta:** ${siteConfig.email}
- **Instagram:** ${siteConfig.instagramUrl} (${siteConfig.instagramHandle})
- **LinkedIn:** ${siteConfig.linkedinUrl}
- **Google Haritalar & Değerlendirmeler:** ${siteConfig.googleRating.toFixed(1)} / 5 (${siteConfig.googleReviewsCount} Google yorumu) — ${siteConfig.googleProfileUrl}

## Hizmetler
${servicesList}

## Temel Sayfalar
- [Ana Sayfa](${buildCanonicalUrl('/')}): Yalova beslenme ve diyet danışmanlık ofisi özeti, hizmetler, sık sorulan sorular ve randevu bağlantıları.
- [Hakkımda](${buildCanonicalUrl('/hakkimda')}): Diyetisyen Ezgi Onaylı Küp'ün beslenme felsefesi ve yaklaşımı.
- [Yüz Yüze & Online Danışmanlık](${buildCanonicalUrl('/danismanlik')}): Yalova Merkez ofisinde yüz yüze danışmanlık ve süreç adımları.
- [Online Danışmanlık](${buildCanonicalUrl('/online-danismanlik')}): Türkiye'nin her yerinden görüntülü online diyetisyen başvuru ve takip süreci.
- [İletişim & Randevu](${buildCanonicalUrl('/iletisim')}): Yalova ofis adresi, harita, telefon, WhatsApp ve iletişim formu.
- [Beslenme Rehberi](${buildCanonicalUrl('/beslenme-rehberi')}): Bilimsel temelli beslenme yazıları ve rehberler.
- [Akademi](${buildCanonicalUrl('/akademi')}): Beslenme eğitimleri, rehberler ve dijital içerikler.

## Beslenme Rehberi Yazıları
${postLinks}

## AI & Tam Metin Kaynakları
- [Tam Bilgi Tabanı (llms-full.txt)](${siteConfig.siteUrl}/llms-full.txt): Tüm hizmet detayları, sık sorulan sorular ve blog yazılarının tam metinleri.
- [RSS Beslemesi](${siteConfig.siteUrl}/rss.xml)
- [Site Haritası](${siteConfig.siteUrl}/sitemap.xml)
`;
}

function generateLlmsFullTxt(siteConfig, faqs, posts, buildCanonicalUrl) {
  const baseSummary = generateLlmsTxt(siteConfig, posts, buildCanonicalUrl);

  const faqSection = faqs
    .map((faq) => `### ${faq.question}\n${faq.answer}`)
    .join('\n\n');

  const fullPosts = posts
    .map(
      (post) => `---

### ${post.title}
- **URL:** ${buildCanonicalUrl(`/beslenme-rehberi/${post.slug}`)}
- **Yayın Tarihi:** ${post.publishedAt}
- **Kategori:** ${post.category}

${post.excerpt}

${post.content}`
    )
    .join('\n\n');

  return `${baseSummary}

---

## Sık Sorulan Sorular (Yalova Diyetisyen & Online Danışmanlık)

${faqSection}

---

## Beslenme Rehberi — Tam Metin Yazılar

${fullPosts}
`;
}

function writeBoth(filename, content) {
  fs.writeFileSync(path.join(distDir, filename), content, 'utf-8');
  fs.writeFileSync(path.join(publicDir, filename), content, 'utf-8');
}

const DISALLOWED_REVIEW_PATTERNS = [
  /\d/,
  /(?:saf\s*yağ|yağdan|yağ\s*yakt|kilo\s*verdim|kiloya\s*düşt|kiloydum|vermesinde|bir\s*buçuk\s*ay|ikinci\s*hafta|\bkg\b)/i,
  /(?:sihirli|mucize|garanti|kesin\s*sonuç|psikiyatr|tedavi\s*etti|kesinlikle\s*aç)/i,
];

function normalizeReviewText(raw) {
  return String(raw || '')
    .trim()
    .replace(/^[“"']+\s*|\s*[”"']+$/g, '')
    .trim();
}

function isCompliantReview(text) {
  const normalized = normalizeReviewText(text);
  if (!normalized) return false;
  return !DISALLOWED_REVIEW_PATTERNS.some((pattern) => pattern.test(normalized));
}

async function syncFeaturableReviewsSnapshot() {
  const apiUrl = 'https://api.featurable.com/v2/widgets/bb40c351-66f4-4a39-8f88-d37b86f41db0';
  const fallbackFile = path.join(rootDir, 'src', 'data', 'googleReviewsFallback.json');
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(apiUrl, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return;
    const raw = await res.json();
    const w = raw?.widget;
    if (!w?.reviews?.length) return;
    const reviews = w.reviews
      .map((r) => ({
        id: r.id,
        authorName: r.author?.name?.trim() || 'Danışan',
        avatarUrl: r.author?.avatarUrl || null,
        rating: r.rating?.value || 5,
        text: normalizeReviewText(r.originalText || r.text || ''),
        publishedAt: r.publishedAt || '',
      }))
      .filter((r) => isCompliantReview(r.text));
    if (!reviews.length) return;
    const out = {
      rating: w.gbpLocationSummary?.rating ?? 5,
      reviewsCount: w.gbpLocationSummary?.reviewsCount ?? reviews.length,
      writeAReviewUri:
        w.gbpLocationSummary?.writeAReviewUri || 'https://share.google/rCPvv9EYYi97paeP6',
      reviews,
    };
    fs.writeFileSync(fallbackFile, `${JSON.stringify(out, null, 2)}\n`, 'utf-8');
    console.log(
      `  ✓ Google yorumları Featurable'dan güncellendi (${out.rating}/5 · ${out.reviewsCount} toplam, ${reviews.length} mevzuata uygun yorum gösteriliyor)`
    );
  } catch {
    // Offline build or temporary network issue: keep existing verified snapshot
  }
}

async function run() {
  await syncFeaturableReviewsSnapshot();
  console.log('🔨 SSR paketi derleniyor (pre-rendering)...');
  execSync('npx vite build --ssr src/entry-server.ts --outDir .ssr-temp', {
    cwd: rootDir,
    stdio: 'inherit',
  });

  const entryFile = path.join(ssrTempDir, 'entry-server.js');
  const {
    render,
    SITEMAP_ROUTES,
    EXTRA_PRERENDER_ROUTES,
    ALLOW_INDEXING,
    SITE_URL,
    SITE_CONFIG,
    YALOVA_FAQS,
    blogPosts,
    buildCanonicalUrl,
  } = await import(pathToFileURL(entryFile).href);

  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const allRoutes = [
    ...SITEMAP_ROUTES.map((r) => r.path),
    ...EXTRA_PRERENDER_ROUTES,
  ];

  for (const routePath of allRoutes) {
    const { html, headTags } = render(routePath);
    const fullPage = buildHeadHtml(template, headTags, html);

    const outPath =
      routePath === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, routePath.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fullPage, 'utf-8');
    console.log(`  ✓ Pre-rendered: ${routePath} -> ${path.relative(rootDir, outPath)}`);
  }

  writeBoth('sitemap.xml', generateSitemapXml(SITEMAP_ROUTES, buildCanonicalUrl));
  writeBoth('robots.txt', generateRobotsTxt(SITE_URL, ALLOW_INDEXING));
  writeBoth('rss.xml', generateRssXml(SITE_CONFIG, blogPosts, buildCanonicalUrl));
  writeBoth('llms.txt', generateLlmsTxt(SITE_CONFIG, blogPosts, buildCanonicalUrl));
  writeBoth('llms-full.txt', generateLlmsFullTxt(SITE_CONFIG, YALOVA_FAQS, blogPosts, buildCanonicalUrl));

  console.log(
    `  ✓ sitemap.xml, robots.txt (${ALLOW_INDEXING ? 'AÇIK' : 'KAPALI - noindex'}), rss.xml, llms.txt & llms-full.txt güncellendi (${SITE_URL})`
  );

  fs.rmSync(ssrTempDir, { recursive: true, force: true });
  console.log('✅ Pre-rendering & AI SEO paket üretimi tamamlandı!');
}

run().catch((err) => {
  fs.rmSync(ssrTempDir, { recursive: true, force: true });
  console.error('❌ Pre-rendering hatası:', err);
  process.exit(1);
});
