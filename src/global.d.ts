/// <reference types="@sveltejs/kit" />

declare module '*.svelte' {
	import { SvelteComponent } from 'svelte';
	export default SvelteComponent;
}

declare module '*.md' {
	const content: string;
	export default content;
}
