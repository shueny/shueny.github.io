/**
 * Blog helpers shared by the blog index, category pages, post pages and RSS.
 *
 * Every page that lists or builds posts goes through `getPublishedPosts()`, so a
 * draft can never leak into production through one forgotten call site (drafts
 * used to be built and listed in the sitemap).
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { MULTILINGUAL_POSTS } from '@/lib/multilingual-posts';

export type BlogPost = CollectionEntry<'blog'>;
export type BlogLang = 'en' | 'zh' | 'de';

export const LANG_LABELS: Record<BlogLang, string> = {
  en: 'English',
  zh: '中文',
  de: 'Deutsch',
};

/** BCP 47 tags for <html lang>, hreflang and og:locale. */
export const LANG_TAGS: Record<BlogLang, { html: string; og: string }> = {
  en: { html: 'en', og: 'en_US' },
  zh: { html: 'zh-Hant', og: 'zh_TW' },
  de: { html: 'de', og: 'de_DE' },
};

export function isPublished(post: BlogPost): boolean {
  return !(import.meta.env.PROD && post.data.draft);
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  return (await getCollection('blog'))
    .filter(isPublished)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** URL-safe category slug: "Engineering & Insights" -> "engineering-insights". */
export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9一-鿿]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Estimated reading time in minutes. CJK text is counted per character
 * (~400 chars/min), everything else per word (~220 words/min). Code blocks
 * are read faster, so they count half.
 */
export function readingTime(body: string): number {
  const code = (body.match(/```[\s\S]*?```/g) ?? []).join(' ');
  const prose = body.replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ');
  const cjk = (prose.match(/[㐀-鿿豈-﫿]/g) ?? []).length;
  const words = (prose.replace(/[㐀-鿿豈-﫿]/g, ' ').match(/[A-Za-zÀ-ÿ0-9_'-]+/g) ?? []).length;
  const codeWords = (code.match(/\S+/g) ?? []).length;
  const minutes = cjk / 400 + words / 220 + codeWords / 440;
  return Math.max(1, Math.round(minutes));
}

export function readingTimeLabel(minutes: number, lang: BlogLang): string {
  if (lang === 'zh') return `${minutes} 分鐘閱讀`;
  if (lang === 'de') return `${minutes} Min. Lesezeit`;
  return `${minutes} min read`;
}

export function formatDate(date: Date, lang: BlogLang): string {
  const locale = lang === 'zh' ? 'zh-TW' : lang === 'de' ? 'de-DE' : 'en-US';
  return date.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' });
}

/** Other-language versions of a post, for hreflang tags and the language links. */
export function getAlternates(slug: string): { lang: BlogLang; slug: string }[] {
  const group = MULTILINGUAL_POSTS[slug];
  if (!group) return [];
  return (Object.entries(group) as [BlogLang, string | undefined][])
    .filter((entry): entry is [BlogLang, string] => Boolean(entry[1]))
    .map(([lang, s]) => ({ lang, slug: s }));
}

/**
 * Related posts: same language first, ranked by shared tags, then same
 * category, then recency. Never returns another translation of the same post.
 */
export function getRelatedPosts(post: BlogPost, all: BlogPost[], limit = 3): BlogPost[] {
  const siblings = new Set(getAlternates(post.slug).map((a) => a.slug));
  const tags = new Set(post.data.tags);
  return all
    .filter((p) => p.slug !== post.slug && !siblings.has(p.slug) && p.data.lang === post.data.lang)
    .map((p) => {
      const shared = p.data.tags.filter((t) => tags.has(t)).length;
      const score = shared * 2 + (p.data.category === post.data.category ? 1 : 0);
      return { p, score };
    })
    .sort((a, b) => b.score - a.score || b.p.data.pubDate.valueOf() - a.p.data.pubDate.valueOf())
    .slice(0, limit)
    .map(({ p }) => p);
}

/** Previous / next post in the same language, by publish date. */
export function getAdjacentPosts(post: BlogPost, all: BlogPost[]) {
  const sameLang = all.filter((p) => p.data.lang === post.data.lang);
  const i = sameLang.findIndex((p) => p.slug === post.slug);
  return {
    newer: i > 0 ? sameLang[i - 1] : undefined,
    older: i >= 0 && i < sameLang.length - 1 ? sameLang[i + 1] : undefined,
  };
}

export function absoluteUrl(pathOrUrl: string, site: URL | string): string {
  return pathOrUrl.startsWith('http') ? pathOrUrl : new URL(pathOrUrl, site).toString();
}
