import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defaultItems, itemNames } from './data/items';

// Each Markdown file in src/content/pages/ is a page, and gets a folder under "More to explore".
// Files starting with an underscore are ignored.
const pages = defineCollection({
	loader: glob({ pattern: '**/[^_]*.md', base: './src/content/pages' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			/** One line under the title. */
			intro: z.string(),
			/** Folder colour. */
			colour: z.enum(['green', 'lavender', 'plum']).default('green'),
			/** What pops out of the folder: left, middle, right. Drawn in src/data/items.ts. */
			items: z.array(z.enum(itemNames)).length(3).default(defaultItems),
			/** Folders are sorted by this, lowest first. */
			order: z.number().default(99),
			/** Drafts show on the dev server only, never on the live site. */
			draft: z.boolean().default(false),
			/** Optional gallery, shown whole (never cropped) under the text. */
			photos: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
		}),
});

export const collections = { pages };
