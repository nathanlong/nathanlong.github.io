import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Transform string to Date object
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()),
      heroImage: z.optional(image()),
    }),
});

const lab = defineCollection({
  loader: file('./src/content/lab/experiments.json'),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      name: z.string(),
      url: z.url(),
      source: z.url(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      status: z.string().optional(),
      image: image(),
      imageAlt: z.string(),
      feature: z.boolean(),
    }),
});

// Net Noodlings issues, routed by issue number: /newsletter/140/
const newsletter = defineCollection({
  loader: glob({
    base: './src/content/newsletter',
    pattern: '**/*.{md,mdx}',
  }),
  schema: z.object({
    title: z.string(),
    issue: z.number().int().positive(),
    pubDate: z.coerce.date(),
    description: z.string().optional(),
    // Overrides for the social card (/og/newsletter/<issue>.jpg)
    social: z
      .object({
        // An '@media/' name, or false for no image. Left out, the issue's
        // first large image is used.
        image: z
          .union([z.string().startsWith('@media/'), z.literal(false)])
          .optional(),
        // Edge or corner of the image to keep in view (sharp's names). Left
        // out, the most interesting region.
        focus: z
          .enum([
            'top',
            'right',
            'bottom',
            'left',
            'right top',
            'right bottom',
            'left bottom',
            'left top',
          ])
          .optional(),
        // A hat id (media/hat--<id>.png), or false for none. Left out, a
        // hat in season on the send date.
        hat: z.union([z.string(), z.literal(false)]).optional(),
      })
      .optional(),
  }),
});

export const collections = { blog, lab, newsletter };
