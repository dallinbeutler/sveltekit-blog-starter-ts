import fetchPosts from '$lib/assets/js/fetchPosts';
import type { PageServerLoad } from './$types';

export const load = (async ({ params }) => {
	const category = params.category;
	const { posts } = await fetchPosts({ category, limit: -1 });

	return {
		posts,
		category,
		total: posts.length
	};
}) satisfies PageServerLoad;
