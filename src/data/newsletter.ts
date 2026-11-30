// Net Noodlings, the weekly newsletter. Issues are written here, in
// src/content/newsletter, and pasted into Buttondown to send, so the site
// owns the archive and Buttondown only handles subscribers and delivery.
import { getCollection, type CollectionEntry } from 'astro:content';

export const NEWSLETTER = {
  name: 'Net Noodlings with Nathan',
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
