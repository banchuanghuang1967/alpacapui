import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, WRITERS } from './site';

const keys = (list: Record<string, unknown>) => Object.keys(list) as [string, ...string[]];

// One folder per post: src/content/posts/my-post/index.md
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: ['*/index.md', '!_*/**'] }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(90, 'Keep the title under 90 characters'),
      seoTitle: z.string().max(60, 'Keep seoTitle under 60 characters').optional(),
      description: z.string().min(40, 'Write at least 40 characters').max(160, 'Keep the description under 160 characters'),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.enum(keys(CATEGORIES)),
      tags: z.array(z.string()).default([]),
      writer: z.enum(keys(WRITERS)).default(keys(WRITERS)[0]),
      cover: image(),
      coverAlt: z.string().min(5, 'Describe the picture for people who cannot see it'),
      coverCredit: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      issue: z.string().optional(),
    }),
});

export const collections = { posts };
