import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Entry id = file name = existing Wix slug, so /post/<slug> URLs are preserved exactly.
  loader: glob({ pattern: '*.md', base: './src/content/blog', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    excerpt: z.string(),
    description: z.string(),
    categories: z.array(z.string()).default([]),
    minutes: z.number().default(3),
    cover: z.string().optional(),
  }),
});

export const collections = { blog };
