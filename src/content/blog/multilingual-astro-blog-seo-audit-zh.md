---
title: '多語系 Astro 部落格的 SEO 健檢：草稿外洩、RSS 失效、hreflang 與結構化資料'
description: '我的 sitemap 列了 62 個網址，真正該被索引的只有 36 個。這篇整理一個三語 Astro 部落格會默默犯下的 SEO 問題——草稿被建置、RSS 根本沒產生、缺少 hreflang——以及每一項可驗證的修法。'
pubDate: 2026-12-11
cover: '/images/blog/multilingual-blog-seo-banner.svg'
category: 'Engineering & Insights'
tags: ['Astro', 'SEO', 'i18n', 'RSS', 'Structured Data']
lang: 'zh'
draft: false
---

Lighthouse 100 分只代表頁面很快，不代表搜尋引擎看到的是**對的頁面**、**對的語言**、**對的 metadata**。這個部落格用英文、繁體中文和德文寫作，以 Astro 建置、部署在 GitHub Pages。當我終於不是為了速度、而是為了 SEO 做一次健檢時，找到的問題全都是效能工具永遠不會提醒的。

這篇就是那次健檢：哪裡錯、為什麼錯、怎麼修——附程式碼。

## 重點整理

| 問題 | 症狀 | 修法 |
| --- | --- | --- |
| 草稿被建置 | sitemap 出現 6 篇草稿、4 個幾乎空白的分類頁 | 全站共用一個 `getPublishedPosts()` |
| RSS 從未產生 | 建置警告、`dist` 裡沒有 `/rss.xml` | Astro 4 的 endpoint 要匯出 `GET`，不是 `get` |
| 樣板殘留頁被索引 | 範例文件、假的 release notes、waitlist 出現在 sitemap | 用同一份清單做 sitemap `filter` 與 `noindex` |
| 沒有 hreflang | 三個語言版本搶同一個關鍵字 | 每篇文章輸出 `rel="alternate" hreflang` 與 `x-default` |
| 部落格頁 `<head>` 幾乎是空的 | 沒有 canonical、Open Graph、Twitter card、GA | 共用的 `SeoHead` 元件 |
| 分類網址含 `&` 與空白 | `/blog/category/Engineering%20&amp;%20Insights/` | slug 化成 `/blog/category/engineering-insights/` |

sitemap 從 **62 個網址降到 36 個**——被拿掉的每一個都是草稿、樣板殘留，或只因為草稿才存在的分類頁。

## 1. 草稿外洩到正式站

部落格首頁有正確過濾草稿：

```ts
const posts = allPosts.filter((post) => !(import.meta.env.PROD && post.data.draft));
```

但文章路由沒有。`getStaticPaths()` 對 collection 裡**每一篇**都產生頁面，所以每篇草稿都有一個真實的 HTML。首頁點不到它們，但 `@astrojs/sitemap` 會列出所有建置出來的頁面——等於親手把 6 篇「Hello world」等級的文章交給 Google。分類路由也有同樣的問題，結果多出 4 個只有草稿的分類頁（`code`、`design`、`markdown`、`space`）。

根本原因不是漏了一個 filter，而是**每個呼叫點各自寫自己的 filter**。修法是只留一個入口：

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

文章頁、分類頁、首頁和 RSS 現在都呼叫它。之後新增任何列出文章的頁面，都沒有理由直接呼叫 `getCollection('blog')`。

## 2. RSS 從來沒有存在過

建置 log 裡有這行，我已經滑過無數次：

```text
[WARN] [router] No API Route handler exists for the method "GET" for the route "/rss.xml".
Found handlers: "get"
```

Astro 4 把 endpoint handler 改成大寫的 HTTP 動詞。靜態建置時小寫的 `get` 會被忽略，所以 `/rss.xml` 根本沒寫進 `dist`。修法就是改成大寫：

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

另外在每一頁加上 `<link rel="alternate" type="application/rss+xml">`，讓讀者和爬蟲都找得到。

**教訓：** 把建置警告當成錯誤。「找不到 handler」的意思就是「這個路由不存在」。

## 3. 樣板殘留頁在跟真正的內容搶排名

這個網站是從 Astro starter 起家的，至今仍帶著範例文件、一個不存在產品的 release notes、兩篇 Next.js 教學和一個 waitlist 頁。對訪客無害，但在搜尋引擎眼中會稀釋網站主題：爬蟲看到的是一個「有一部分在講虛構 SaaS」的作品集。

刪除是比較大的決定，所以我先把它們移出搜尋，並由同一份清單驅動：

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

同一組路徑前綴也會讓樣板 layout 輸出 `noindex`。只從 sitemap 移除是不夠的：只要有其他地方連過去，頁面一樣會被爬到、被索引。

這裡有個陷阱：原本的 layout 透過 `astro-seo` 的 `extend.meta` 塞 `noindex`，而 `astro-seo` 本身又預設輸出 `index, follow`，結果同一頁出現**兩個互相矛盾的 robots 標籤**。正確做法是把 `noindex` 傳給元件本身的 prop，只輸出一個標籤。

## 4. hreflang：告訴 Google 這三個版本是同一篇文章

大部分文章有三個語言、三個網址。沒有標註的話，搜尋引擎會把它們當成三篇講同一件事的不同頁面——還可能把德文版推給用英文搜尋的人。

站上本來就有一份翻譯群組對照表，給頁面內的語言切換器用。SEO 標籤直接重用它，切換器和標籤就不可能不一致：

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

三個關鍵細節：

1. **每個版本都要列出所有版本，包含自己。** hreflang 必須互相指向，否則會被忽略。
2. **只列已發佈的翻譯。** 指向草稿網址（現在已不存在）會破壞互相指向的關係。
3. **`<html lang>` 跟著文章走。** 原本中文、德文文章也寫死 `lang="en"`，現在分別是 `zh-Hant` 與 `de`，順帶改善螢幕閱讀器的發音和中文字型的 fallback。

每篇文章上方也有一排看得見的「其他語言版本：English · Deutsch」連結。hreflang 是給爬蟲的提示；一般連結則是爬蟲和人都會點的。

## 5. 所有部落格頁共用一個 `<head>`

原本部落格首頁和文章 layout 都各自手寫 `<title>` 和 `<meta name="description">`，然後就沒了。沒有 canonical、沒有 Open Graph 圖片（分享連結沒有預覽圖），也沒有 GA——因為 GA 程式碼放在部落格沒用到的 layout 裡。

現在由一個 `SeoHead` 元件統一輸出 canonical、robots、Open Graph（`article:published_time`、`article:tag`⋯）、Twitter card、hreflang、RSS 連結與 JSON-LD。文章頁輸出 `BlogPosting` 與 `BreadcrumbList`：

```json
{
  "@type": "BlogPosting",
  "headline": "…",
  "inLanguage": "zh-Hant",
  "datePublished": "2026-12-11T00:00:00.000Z",
  "timeRequired": "PT5M",
  "author": { "@type": "Person", "name": "Shueny Wang" },
  "isPartOf": { "@type": "Blog", "@id": "https://shueny.github.io/blog/#blog" }
}
```

## 6. 分類網址

原本分類名稱直接當網址片段，「Engineering & Insights」變成 `/blog/category/Engineering%20&amp;%20Insights/`——在百分比編碼的路徑裡還夾著 HTML escape。能用，但脆弱又難讀。一個小小的 `categorySlug()` 把它變成 `/blog/category/engineering-insights/`。

## 順手加上的閱讀功能

既然 layout 都要重寫了，就把我自己讀技術文章時想要的東西加進去——全部不需要新增 React island：

- **文章目錄**：由 `post.render()` 回傳的 `headings` 產生，桌機版固定在側邊並標示目前章節，手機版可收合。
- **閱讀時間**：中日韓文字以字數、拉丁文字以單字數計算，中文文章不會再顯示「1 分鐘」。
- **程式碼複製按鈕**與一條細細的閱讀進度條。
- **延伸閱讀**：同語言文章，依共同標籤、再依分類排序。

## 可以直接拿去用的檢查清單

- [ ] 所有列出或建置文章的頁面，都經過同一個「已發佈文章」helper。
- [ ] 建置 log 裡沒有任何 router 警告。
- [ ] `dist/sitemap-0.xml` 裡只有你願意讓陌生人第一眼看到的頁面。
- [ ] 每頁只有一個 robots meta 標籤。
- [ ] 各語言版本以 hreflang 與 `x-default` 互相指向。
- [ ] `<html lang>` 與內容語言一致。
- [ ] 每頁都有 canonical 網址與 Open Graph 圖片。

這些都不會反映在 Lighthouse 分數上，但每一項都決定了搜尋引擎實際索引的是什麼。
