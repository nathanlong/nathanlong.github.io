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

/** The frontmatter's hat: a Hat, null for none, undefined to pick one */
function hatOverride({ data }: Issue) {
  const id = data.social?.hat;
  if (id === undefined) return undefined;
  if (id === false) return null;
  const hat = hats.find((h) => h.id === id);
  if (!hat)
    throw new Error(
      `Issue #${data.issue}: no hat "${id}" (have: ${hats.map((h) => h.id).join(', ')})`,
    );
  return hat;
}

export const GET: APIRoute<{ entry: Issue }> = async ({ props: { entry } }) => {
  const { issue, title, pubDate } = entry.data;
  // Rotate through the dayparts by issue, each in its own light or dark
  const daypart = dayparts[issue % dayparts.length];
  const override = hatOverride(entry);
  const hat = override === undefined ? hatFor(pubDate, issue) : override;
  const jpg = await renderCardCached({
    title,
    kicker: NEWSLETTER.name.replace(/ with Nathan$/, ''),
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
