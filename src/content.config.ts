import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    summary: z.string(),
    period: z.string(),
    team: z.string(),
    role: z.string(),
    stack: z.string(),
    link: z.url().optional(),
  }),
});

export const collections = { projects };
