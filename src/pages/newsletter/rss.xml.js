import rss from '@astrojs/rss';
import {
  NEWSLETTER,
  getIssues,
  issueHref,
  issueTitle,
} from '@/data/newsletter';
import { createFeedRenderer } from '@/lib/feed';

// The newest issues only; the archive page lists the rest
const FEED_LENGTH = 30;

export async function GET(context) {
  const issues = (await getIssues()).slice(0, FEED_LENGTH);
  const renderEntry = await createFeedRenderer();
  return rss({
    title: NEWSLETTER.name,
    description:
      'Thoughts, links, and occasional insights about working in the web industry.',
    site: context.site,
    items: await Promise.all(
      issues.map(async (issue) => {
        const link = new URL(issueHref(issue), context.site);
        return {
          title: issueTitle(issue),
          description: issue.data.description,
          pubDate: issue.data.pubDate,
          link: link.href,
          content: await renderEntry(issue, link),
        };
      }),
    ),
  });
}
