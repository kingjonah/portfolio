// Content model: see SITE-BRIEF.md section 10.3.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string() });
const credit = z.object({ role: z.string(), name: z.string() });
const video = z.object({ vimeoId: z.string(), poster: z.string().optional(), title: z.string() });

const imageItem = (image: any) =>
  z.object({
    src: image(),
    alt: z.string(),
    caption: z.string().optional(),
    credit: z.string().optional(),
    kind: z.enum(['documentation', 'detail', 'installation', 'still']).optional(),
  });

const historyItem = z.object({
  year: z.number(),
  type: z.enum(['exhibition', 'screening', 'festival', 'award', 'collection']),
  title: z.string(),
  venue: z.string().optional(),
  city: z.string().optional(),
  curator: z.string().optional(),
  url: z.string().optional(),
});

// One collection holds both projects (index.md) and their parts (any other .md
// file in the project folder). `kind` tells them apart; the parent is the folder.
// Everything defaults to draft: true until Jonah approves it.
const projectFields = (image: any) =>
  z.object({
    kind: z.literal('project'),
    title: z.string(),
    yearStart: z.number(),
    yearEnd: z.number().optional(),
    ongoing: z.boolean().default(false),
    status: z.enum(['current', 'earlier']),
    order: z.number(),
    oneLine: z.string(),
    medium: z.string(),
    feedImage: z.object({ src: image(), alt: z.string() }).optional(),
    feedLoop: z.object({ mp4: z.string(), webm: z.string() }).optional(),
    lead: imageItem(image).optional(),
    images: z.array(imageItem(image)).default([]),
    video: video.optional(),
    credits: z.array(credit).default([]),
    support: z.array(z.string()).default([]),
    links: z.array(link).default([]),
    history: z.array(historyItem).default([]),
    quote: z.object({ text: z.string(), source: z.string(), url: z.string().optional() }).optional(),
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
  });

const partFields = (image: any) =>
  z.object({
    kind: z.literal('part'),
    title: z.string(),
    year: z.number().optional(),
    type: z.enum(['work', 'exhibition', 'text', 'talk', 'commission', 'edition']),
    medium: z.string().optional(),
    dimensions: z.string().optional(),
    duration: z.string().optional(),
    edition: z.string().optional(),
    collection: z.string().optional(),
    venue: z.string().optional(),
    city: z.string().optional(),
    dates: z.string().optional(),
    curator: z.string().optional(),
    publication: z.string().optional(),
    event: z.string().optional(),
    images: z.array(imageItem(image)).default([]),
    video: video.optional(),
    credits: z.array(credit).default([]),
    links: z.array(link).default([]),
    related: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    layout: z
      .enum(['film', 'object', 'catalogue', 'exhibition', 'text', 'talk', 'link', 'installation', 'list'])
      .optional(),
    columns: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]).optional(),
    draft: z.boolean().default(true),
  });

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.discriminatedUnion('kind', [projectFields(image), partFields(image)]),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    type: z.enum(['essay', 'article', 'chapter', 'lecture', 'panel', 'symposium']),
    venue: z.string().optional(),
    url: z.string().optional(),
    fullText: z.boolean().default(false),
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
  }),
});

export const collections = { projects, writing };
