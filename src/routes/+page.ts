import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load = (async () => {
	try {
		const ReadMeFile = await import('../../README.md')
		const ReadMe = (ReadMeFile as any).default
		
		return {
			ReadMe
		};
	} catch (err) {
		if (err instanceof Error) {
			error(500, err);
		}
		error(500, new Error('Something went wrong'));
	}
}) satisfies PageLoad;
