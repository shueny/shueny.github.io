import rss from '@astrojs/rss';
import { siteConfig } from '@/config/site';
import { getPublishedPosts } from '@/lib/blog';

export async function GET(context) {
  const posts = await getPublishedPosts();
  return rss({
    title: `${siteConfig.name} — Engineering Blog`,
    description: 'Frontend architecture, web performance, security and AI — notes by Shueny Wang.',
    site: context.site,
    trailingSlash: true,
    customData: '<language>en</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: [post.data.category, ...post.data.tags],
      link: `/blog/${post.slug}/`,
    })),
  });
}
