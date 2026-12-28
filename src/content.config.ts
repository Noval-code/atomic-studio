import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lang = z.enum(['id', 'en']);

const uniqueId = ({ entry }: { entry: string }) =>
  entry.replace(/\.json$/i, '').replaceAll('/', '-');

const services = defineCollection({
  loader: glob({
    pattern: '**/*.json',
    base: './src/content/services',
    generateId: uniqueId,
  }),
  schema: z.object({
    lang,
    slug: z.string(),
    order: z.number(),
    icon: z.enum(['web', 'mobile', 'custom']),
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    description: z.string(),
    deliverables: z.array(z.string()),
  }),
});

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.json',
    base: './src/content/projects',
    generateId: uniqueId,
  }),
  schema: z.object({
    lang,
    slug: z.string(),
    title: z.string(),
    subtitle: z.string(),
    tag: z.string(),
    year: z.string().optional(),
    role: z.string().optional(),
    type: z.string(),
    featured: z.boolean(),
    draft: z.boolean().default(true),
    order: z.number(),
    summary: z.string(),
    overview: z.array(z.string()),
    challenge: z.string(),
    approach: z.array(z.string()),
    outcome: z.string(),
    scope: z.array(z.string()),
    cover: z.string().optional(),
    image: z.string().optional(),
    live: z.url().optional(),
    technologies: z.array(z.string()).default([]),
    features: z.array(z.object({ title: z.string(), description: z.string() })).default([]),
  }),
});

export const collections = { services, projects };
