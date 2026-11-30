// Social card for each newsletter issue: /og/newsletter/140.jpg
import type { APIRoute } from 'astro';
import { dayparts } from '@/data/dayparts';
import { hatFor, hats } from '@/data/hats';
import { NEWSLETTER, getIssues, type Issue } from '@/data/newsletter';
import { firstUsableImage, renderCardCached } from '@/lib/og';

export async function getStaticPaths() {
  return (await getIssues()).map((entry) => ({
    params: { issue: String(entry.data.issue) },
    props: { entry },
  }));
}

const mediaFile = (name: string) => name.replace(/^@media\//, 'media/');

/** The frontmatter's image, or else the first large image in the issue */
async function backgroundFor({ data, body = '' }: Issue) {
  if (data.social?.image === false) return undefined;
  if (data.social?.image) return mediaFile(data.social.image);
  const names = body.match(/@media\/[\w.-]+\.(?:jpe?g|png|gif|webp)/g) ?? [];
  return firstUsableImage(names.map(mediaFile));
}

/** The frontmatter's hat, none if it says false, or else one in season */
function hatForIssue({ data }: Issue) {
  const id = data.social?.hat;
  if (id === false) return undefined;
  if (id === undefined) return hatFor(data.pubDate, data.issue);
  const hat = hats.find((h) => h.id === id);
  if (!hat)
    throw new Error(
      `Issue #${data.issue}: no hat "${id}" (have: ${hats.map((h) => h.id).join(', ')})`,
    );
  return hat;
}

export const GET: APIRoute<{ entry: Issue }> = async ({ props: { entry } }) => {
  const { issue, title } = entry.data;
  // Rotate through the dayparts by issue, each in its own light or dark
  const daypart = dayparts[issue % dayparts.length];
  const hat = hatForIssue(entry);
  const jpg = await renderCardCached({
    title,
    kicker: NEWSLETTER.shortName,
    mark: `#${issue}`,
    image: await backgroundFor(entry),
    focus: entry.data.social?.focus,
    hat: hat ? `media/hat--${hat.id}.png` : undefined,
    daypart: daypart.id,
    dark: daypart.dark,
  });
  return new Response(new Uint8Array(jpg), {
    headers: { 'Content-Type': 'image/jpeg' },
  });
};
