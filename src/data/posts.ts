import blogMediterranean from '../assets/blog-mediterranean.webp';
import blogWeight from '../assets/blog-weight.webp';
import blogProtein from '../assets/blog-protein.webp';
import blogWater from '../assets/blog-water.webp';
import faceToFace from '../assets/face-to-face.webp';
import onlineConsulting from '../assets/online-consulting.webp';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'yazı' | 'video' | 'rehber';
  readTime: number;
  publishedAt: string;
  updatedAt?: string;
  image: string;
  imageAlt: string;
  keywords?: string;
}

const IMAGE_MAP: Record<string, string> = {
  mediterranean: blogMediterranean,
  weight: blogWeight,
  protein: blogProtein,
  water: blogWater,
  clinic: faceToFace,
  online: onlineConsulting,
};

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: normalized.trim() };
  }

  const data: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }

  return { data, body: match[2].trim() };
}

const markdownModules = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export const blogPosts: BlogPost[] = Object.entries(markdownModules)
  .filter(([filePath]) => !filePath.endsWith('/README.md'))
  .map(([filePath, raw], index) => {
    const { data, body } = parseFrontmatter(raw);
    const fallbackSlug = filePath.split('/').pop()?.replace(/\.md$/, '') ?? `post-${index + 1}`;
    const rawCategory = data.category;
    const category: BlogPost['category'] =
      rawCategory === 'video' || rawCategory === 'rehber' ? rawCategory : 'yazı';
    const imageKey = data.image || 'mediterranean';

    return {
      id: data.slug || fallbackSlug,
      slug: data.slug || fallbackSlug,
      title: data.title || fallbackSlug,
      excerpt: data.excerpt || '',
      content: body,
      category,
      readTime: Number(data.readTime) || 5,
      publishedAt: data.publishedAt || '2025-01-01',
      updatedAt: data.updatedAt,
      image: IMAGE_MAP[imageKey] || imageKey,
      imageAlt: data.imageAlt || data.title || 'Beslenme rehberi görseli',
      keywords: data.keywords,
    };
  })
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
