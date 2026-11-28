import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(['zh', 'en']),
    slugKey: z.string(),
    publishedAt: z.string(),
    readingMinutes: z.number(),
    projectSlug: z.enum(['cloudlink', 'gitskins', 'openpet']),
    projectLabel: z.string(),
    tags: z.array(z.string())
  })
});

export const collections = { writing };
