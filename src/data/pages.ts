import { getCollection } from 'astro:content';

/** Every page to show, in folder order. Drafts are included on the dev server only. */
export async function getPages() {
	const pages = await getCollection('pages', ({ data }) => import.meta.env.DEV || !data.draft);
	return pages.sort((a, b) => a.data.order - b.data.order);
}
