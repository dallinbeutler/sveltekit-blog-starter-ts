import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load = (async ({ params }) => {
	try {
		const post = await import(`../../../lib/posts/${params.post}.md`);

		return {
			PostContent: post.default,
			meta: { ...(post.metadata as Omit<typeof post.metadata, 'title'> & { title: string }), slug: params.post }
		};
	} catch (err) {
		if (err instanceof Error) {
			error(404, err);
		}
		error(404, 'Not found');
	}
}) satisfies PageLoad;
