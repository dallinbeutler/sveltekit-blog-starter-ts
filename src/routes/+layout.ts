import { error } from '@sveltejs/kit';
import type { LayoutLoad } from './$types';

// Ensures all pages under this layout (which is all of them) are statically prerendered at build time
export const prerender = true;

// Allows client side routing. Necessary for page transitions and link prefetching; change to false if you prefer ordinary routing without JS
export const csr = true;

export const load = (({ url }) => {
	try {
		return {
			path: url.pathname
		};
	} catch (err) {
		if (err instanceof Error) {
			error(500, err);
		}
		error(500, new Error('Something went wrong'));
	}
}) satisfies LayoutLoad;
