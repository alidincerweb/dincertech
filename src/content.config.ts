import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    category: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    coverImage: z.string().default('/images/technology-grid.svg'),
    coverAlt: z.string().default('DincerTech kurumsal teknoloji illüstrasyonu'),
    ogImage: z.string().default('/images/technology-grid.svg'),
    author: z.string(),
    tags: z.array(z.string()),
    seoTitle: z.string(),
    seoDescription: z.string(),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    relatedServices: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});
export const collections = { blog };
