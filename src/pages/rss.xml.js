import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '@/consts';
import { createFeedRenderer } from '@/lib/feed';

export async function GET(context) {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const renderEntry = await createFeedRenderer();
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: await Promise.all(
      posts.map(async (post) => {
        const link = new URL(`/blog/${post.id}/`, context.site);
        return {
          title: post.data.title,
          description: post.data.description,
          pubDate: post.data.pubDate,
          categories: post.data.tags,
          link: link.href,
          content: await renderEntry(post, link),
        };
      }),
    ),
  });
}
