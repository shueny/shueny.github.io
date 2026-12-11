---
title: 'Auditing My Multilingual Astro Blog for SEO: Drafts, RSS, hreflang and Structured Data'
description: 'My sitemap listed 62 URLs; only 36 deserved to be there. A walkthrough of the SEO bugs a trilingual Astro blog quietly ships — leaked drafts, a dead RSS feed, missing hreflang — and the small, testable fixes for each.'
pubDate: 2026-12-11
cover: '/images/blog/multilingual-blog-seo-banner.svg'
category: 'Engineering & Insights'
tags: ['Astro', 'SEO', 'i18n', 'RSS', 'Structured Data']
lang: 'en'
draft: false
---

A Lighthouse score of 100 tells you a page is fast. It says nothing about whether search engines see the *right* pages, in the *right* language, with the *right* metadata. This blog is written in English, Traditional Chinese and German, built with Astro, and hosted on GitHub Pages. When I finally audited it for SEO instead of speed, I found problems that no performance tool would ever flag.

This post is the audit: what was wrong, why it was wrong, and the fix — with the code.

## TL;DR

| Problem | Symptom | Fix |
| --- | --- | --- |
| Drafts were built | 6 draft posts in the sitemap, 4 empty-ish category pages | One `getPublishedPosts()` helper used everywhere |
| RSS feed never generated | Build warning, no `/rss.xml` in `dist` | Astro 4 endpoints export `GET`, not `get` |
| Starter-template pages indexed | Demo docs, sample releases, a waitlist in the sitemap | Sitemap `filter` + `noindex` from one list |
| No hreflang | Three translations competing for one query | `rel="alternate" hreflang` + `x-default` per post |
| Blog pages had a bare `<head>` | No canonical, Open Graph, Twitter card or analytics | A shared `SeoHead` component |
| Category URLs with `&` and spaces | `/blog/category/Engineering%20&amp;%20Insights/` | Slugify: `/blog/category/engineering-insights/` |

The sitemap went from **62 URLs to 36** — every removed URL was a draft, a template leftover, or a category page that only existed because of drafts.

## 1. Drafts leaked into production

The blog index filtered drafts correctly:

```ts
const posts = allPosts.filter((post) => !(import.meta.env.PROD && post.data.draft));
```

But the post route didn't. `getStaticPaths()` mapped over *every* entry in the collection, so each draft got a real HTML page. Nobody could click to it from the index — but `@astrojs/sitemap` lists every built page, so Google was handed six "Hello world"-grade posts. The category route had the same bug, which created four category pages (`code`, `design`, `markdown`, `space`) populated only by drafts.

The root cause wasn't one missing filter; it was that **each call site owned its own filter**. The fix is a single entry point:

```ts
// src/lib/blog.ts
export function isPublished(post: BlogPost): boolean {
  return !(import.meta.env.PROD && post.data.draft);
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  return (await getCollection('blog'))
    .filter(isPublished)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
```

The post route, category route, index and RSS feed all call it now. A future page that lists posts has no reason to call `getCollection('blog')` directly.

## 2. The RSS feed silently didn't exist

The build log had this line, which I had scrolled past many times:

```text
[WARN] [router] No API Route handler exists for the method "GET" for the route "/rss.xml".
Found handlers: "get"
```

Astro 4 renamed endpoint handlers to uppercase HTTP verbs. A lowercase `get` export is ignored in static builds, so `/rss.xml` was never written to `dist`. The fix is to uppercase it:

```js
export async function GET(context) {
  const posts = await getPublishedPosts();
  return rss({
    title: `${siteConfig.name} — Engineering Blog`,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: [post.data.category, ...post.data.tags],
      link: `/blog/${post.slug}/`,
    })),
  });
}
```

I also added `<link rel="alternate" type="application/rss+xml">` to every page so readers and crawlers can discover it.

**Lesson:** treat build warnings as failures. A warning that says "no handler" means a route that does not exist.

## 3. Template leftovers were competing with real content

The site started from an Astro starter. It still ships demo documentation, sample "release notes" for a product that doesn't exist, two guides about Next.js and a waitlist page. They are harmless to visitors, but in search they dilute the site's topic: a crawler sees a portfolio that is partly about a fictional SaaS.

Deleting them is a bigger decision, so I took them out of search instead, driven by one list:

```js
// astro.config.mjs
sitemap({
  filter: (page) => {
    const { pathname } = new URL(page);
    return !NOINDEX_PATH_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );
  },
}),
```

The same prefixes drive a `noindex` robots tag in the template layout. Removing a page from the sitemap alone is not enough: anything linked from elsewhere can still be crawled and indexed.

One trap here: the layout already passed `noindex` through `astro-seo`'s `extend.meta`, while `astro-seo` itself emitted a default `index, follow`. The page ended up with **two contradictory robots tags**. Pass `noindex` to the component's own prop so only one tag is rendered.

## 4. hreflang: telling Google the three versions are one article

Most posts exist in three languages at three URLs. Without annotations, search engines treat them as three separate pages about the same thing — and may show the German version to an English searcher.

I already had a map of translation groups for the in-page language switcher. Reusing it for SEO means the switcher and the tags can't disagree:

```astro
---
const alternates = getAlternates(slug).filter((a) => publishedSlugs.has(a.slug));
const hreflang = alternates.length > 1
  ? [
      ...alternates.map((a) => ({ hreflang: LANG_TAGS[a.lang].html, href: `/blog/${a.slug}/` })),
      { hreflang: 'x-default', href: `/blog/${enVersion.slug}/` },
    ]
  : [];
---
{hreflang.map((alt) => <link rel="alternate" hreflang={alt.hreflang} href={alt.href} />)}
```

Three details matter:

1. **Every version lists every version, including itself.** hreflang must be reciprocal or it is ignored.
2. **Only published translations.** Linking to a draft URL (which no longer exists) would break the reciprocity.
3. **`<html lang>` follows the post.** The layout used to hard-code `lang="en"` on Chinese and German articles. It is now `zh-Hant` or `de`, which also improves screen-reader pronunciation and font fallback for CJK text.

Each post also shows a visible "Also available in: 中文 · Deutsch" link row. hreflang is a hint for crawlers; a plain link is something both crawlers and humans follow.

## 5. One `<head>` for every blog page

The blog index and post layout each hand-wrote a `<title>` and a `<meta name="description">` — and nothing else. No canonical URL, no Open Graph image (shared links showed no preview), and no analytics, because the analytics snippet lived in a layout the blog didn't use.

Now a single `SeoHead` component renders canonical, robots, Open Graph (`article:published_time`, `article:tag`, …), Twitter card, hreflang, the RSS link and JSON-LD. Posts emit `BlogPosting` plus `BreadcrumbList`:

```json
{
  "@type": "BlogPosting",
  "headline": "…",
  "inLanguage": "en",
  "datePublished": "2026-12-11T00:00:00.000Z",
  "timeRequired": "PT5M",
  "author": { "@type": "Person", "name": "Shueny Wang" },
  "isPartOf": { "@type": "Blog", "@id": "https://shueny.github.io/blog/#blog" }
}
```

## 6. Category URLs

Categories were used as URL segments verbatim, so "Engineering & Insights" became `/blog/category/Engineering%20&amp;%20Insights/` — HTML-escaped inside a percent-encoded path. It works, but it's fragile and unreadable. A small `categorySlug()` turns it into `/blog/category/engineering-insights/`.

## Reading features that came along

Once the layout was being rebuilt anyway, I added the things I want as a reader of technical posts — all without a new framework island:

- **Table of contents** built from `post.render()`'s `headings`, sticky on desktop with the active section highlighted, collapsible on mobile.
- **Reading time** that counts CJK text per character and Latin text per word, so Chinese posts don't show "1 min read".
- **Copy buttons** on code blocks, and a thin reading-progress bar.
- **Related posts** in the same language, ranked by shared tags, then category.

## Checklist you can steal

- [ ] Every page that lists or builds posts goes through one published-posts helper.
- [ ] Zero router warnings in the build log.
- [ ] `dist/sitemap-0.xml` contains only pages you'd want a stranger to land on.
- [ ] Exactly one robots meta tag per page.
- [ ] Translations link to each other reciprocally with hreflang and `x-default`.
- [ ] `<html lang>` matches the content language.
- [ ] Every page has a canonical URL and an Open Graph image.

None of these show up in a Lighthouse score. All of them decide what a search engine actually indexes.
