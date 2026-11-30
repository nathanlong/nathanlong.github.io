import { render } from 'astro:content';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { getContainerRenderer as mdxRenderer } from '@astrojs/mdx/container-renderer';

// Feed readers render posts outside the site, so relative links and images
// (including Astro's /_astro/ assets) are resolved against the post's URL.
const absolutize = (html, base) =>
  html.replace(
    /(\s(?:href|src)=")([^"#][^"]*)"/g,
    (_, attr, url) => `${attr}${new URL(url, base)}"`,
  );

// Feed readers drop scripts and site CSS, so remove what only works on the
// site: scripts, JS-driven buttons (code-block Expand, video play/pause),
// and Astro's scoped-style attributes.
const forFeed = (html) =>
  html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
    .replace(/<button\b[^>]*>[\s\S]*?<\/button>/g, '')
    .replace(/\sdata-astro-cid-\w+(="[^"]*")?/g, '');

/**
 * Returns a function that renders a collection entry to feed-ready HTML.
 * Markdown entries come with their HTML; MDX entries are components, so
 * they're rendered here.
 */
export async function createFeedRenderer() {
  const container = await AstroContainer.create({
    renderers: await loadRenderers([mdxRenderer()]),
  });
  return async (entry, link) => {
    let html = entry.rendered?.html;
    if (!html) {
      const { Content } = await render(entry);
      html = await container.renderToString(Content);
    }
    return absolutize(forFeed(html), link);
  };
}
