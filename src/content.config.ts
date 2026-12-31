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
    // Shown as a "Key takeaways" box at the top of the post.
    takeaways: z.array(z.string()).default([]),
    // Self-hosted video from data/videos.ts (by slug), played in place above the article.
    video: z.string().optional(),
    // Free tool promoted at the end of the post (a calculator path from TOOLS in data/blog.ts).
    tool: z.string().optional(),
    // Questions answered at the end of the post, also published as FAQPage structured data.
    // Search phrases the post targets, published as BlogPosting keywords.
    keywords: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    // Interactive block (see src/components/tools). Shown where the post has <!--widget-->, otherwise after the body.
    widget: z.enum(['ideas', 'redesign-checklist', 'seo-cost', 'package-builder', 'marketing-check', 'nonprofit-plan', 'website-cost']).optional(),
    // Short lead form after the post body, before any interactive block (see src/components/tools/CheckForm.astro).
    check: z.enum(['marketing', 'plumber', 'video', 'b2b', 'builder', 'nonprofit', 'realestate', 'hvac']).optional(),
  }),
});

export const collections = { blog };
