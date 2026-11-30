import { getCollection, type CollectionEntry } from 'astro:content';

export const NEWSLETTER = {
  name: 'Net Noodlings with Nathan',
  /** For tight spots, like the social card's label */
  shortName: 'Net Noodlings',
  archive: '/newsletter/archive/',
  rss: '/newsletter/rss.xml',
  subscribe: 'https://buttondown.com/api/emails/embed-subscribe/nathanlong',
  referral: 'https://buttondown.com/refer/nathanlong',
};

export type Issue = CollectionEntry<'newsletter'>;

export const issueHref = (issue: Issue) => `/newsletter/${issue.data.issue}/`;

/** How an issue is titled everywhere it's listed or shown: "#140: Title" */
export const issueTitle = (issue: Issue) =>
  `#${issue.data.issue}: ${issue.data.title}`;

/** Every issue, newest first */
export async function getIssues(): Promise<Issue[]> {
  return (await getCollection('newsletter')).sort(
    (a, b) => b.data.issue - a.data.issue,
  );
}
