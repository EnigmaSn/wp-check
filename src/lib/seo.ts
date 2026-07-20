import type { Metadata } from 'next';
import type { WpSeoData } from '@/lib/wp/types';

// === Parse Yoast SEO data from WordPress ===

export function parseYoastSEO(yoastHead: string): WpSeoData | null {
  if (!yoastHead) return null;

  try {
    // Extract meta values from Yoast's <meta> tags format
    const extract = (key: string): string => {
      const regex = new RegExp(`${key}:\\s*"([^"]+)"`, 'i');
      const match = yoastHead.match(regex);
      return match?.[1] || '';
    };

    const extractRobots = (): WpSeoData['robots'] => {
      const robotsStr = extract('robots');
      if (!robotsStr) {
        return {
          index: 1,
          nofollow: 0,
          noindex: 0,
          noroledata: 0,
          'max-snippet': -1,
          'max-image-preview': 'large',
          'max-video-preview': -1,
        };
      }

      return {
        index: robotsStr.includes('noindex') ? 0 : 1,
        nofollow: robotsStr.includes('nofollow') ? 1 : 0,
        noindex: robotsStr.includes('noindex') ? 1 : 0,
        noroledata: 0,
        'max-snippet': parseMaxSnippet(robotsStr),
        'max-image-preview': extractMaxImagePreview(robotsStr),
        'max-video-preview': -1,
      };
    };

    return {
      title: extract('title') || extract('slugged_title'),
      description: extract('description'),
      metakey: extract('metakey'),
      metadesc: extract('metadesc'),
      canonical: extract('canonical'),
      robots: extractRobots(),
      schema: {
        webPage: {
          about: null,
          article: null,
          breadcrumbs: { itemListElement: [] },
        },
      },
    };
  } catch {
    return null;
  }
}

function parseMaxSnippet(robots: string): number {
  const match = robots.match(/"max-snippet":(\d+)/);
  return match ? parseInt(match[1], 10) : -1;
}

function extractMaxImagePreview(robots: string): string {
  const match = robots.match(/"max-image-preview":["']([^"']+)/);
  return match?.[1] || 'large';
}

// === Generate Metadata for Next.js (SEO optimized) ===

export function generateSeoMetadata(
  seoData?: WpSeoData | null,
  fallback: {
    title?: string;
    description?: string;
    openGraph?: Partial<Metadata['openGraph']>;
    robots?: string;
  } = {}
): Metadata {
  const title = seoData?.title || fallback.title || 'WordPress + Next.js';
  const description = seoData?.description || fallback.description || '';
  const canonical = seoData?.canonical || '';

  // Parse robots directive
  let robotsDirective: string | undefined;
  if (seoData?.robots) {
    const { index, nofollow } = seoData.robots;
    if (index === 0) {
      robotsDirective = 'noindex, nofollow';
    } else if (nofollow === 1) {
      robotsDirective = 'index, nofollow';
    }
  } else if (fallback.robots) {
    robotsDirective = fallback.robots;
  }

  return {
    title: title,
    description: description,
    ...(canonical && { alternates: { canonical } }),
    ...(robotsDirective && { robots: robotsDirective }),
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonical || undefined,
      ...fallback.openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

// === Generate Sitemap Entries ===

export interface SitemapEntry {
  url: string;
  lastModified?: string;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export function generateSitemapEntries(
  baseUrl: string,
  posts: Array<{ slug: string; modified?: string }>,
  pages: Array<{ slug: string; modified?: string }>
): SitemapEntry[] {
  const entries: SitemapEntry[] = [
    { url: `${baseUrl}`, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.9 },
  ];

  // Add posts
  for (const post of posts) {
    entries.push({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.modified || undefined,
      changeFrequency: 'yearly',
      priority: 0.7,
    });
  }

  // Add pages
  for (const page of pages) {
    if (page.slug === 'home') continue; // Skip home, already added
    entries.push({
      url: `${baseUrl}/${page.slug}`,
      lastModified: page.modified || undefined,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  return entries;
}

// === Generate JSON-LD Structured Data ===

export function generateJsonLd(
  type: 'Article' | 'WebPage' | 'BreadcrumbList' | 'Organization',
  data: Record<string, unknown>
): string {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  };

  return JSON.stringify(jsonLd);
}

export function getJsonLdScript(jsonLdString: string): React.ScriptComponentProps {
  return {
    type: 'application/ld+json',
    dangerouslySetInnerHTML: { __html: jsonLdString },
  };
}

import type { ScriptComponentProps } from 'next/script';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function generateBreadcrumbJsonLd(
  baseUrl: string,
  breadcrumbs: BreadcrumbItem[]
): string {
  return generateJsonLd('BreadcrumbList', {
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@id': item.url,
        name: item.name,
      },
    })),
  });
}

export function generateArticleJsonLd(
  baseUrl: string,
  post: {
    title: string;
    slug: string;
    date: string;
    author?: string;
    featuredImage?: string;
    excerpt?: string;
  }
): string {
  return generateJsonLd('Article', {
    headline: post.title,
    url: `${baseUrl}/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.date,
    description: post.excerpt || '',
    image: post.featuredImage ? [post.featuredImage] : undefined,
    author: post.author
      ? { '@type': 'Person', name: post.author }
      : undefined,
  });
}