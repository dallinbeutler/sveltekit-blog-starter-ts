<!-- Renders any page at /blog/category/* -->
<script lang="ts">
	import PostsList from '$lib/components/PostsList.svelte';
	import Pagination from '$lib/components/Pagination.svelte';
	import { postsPerPage } from '$lib/config';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const { posts, category, total } = data;
	const page = 1;

	let lowerBound = $derived((page * postsPerPage) - (postsPerPage - 1) || 1);
	let upperBound = $derived(Math.min(page * postsPerPage, total));
</script>

<svelte:head>
	<title>Category: {category}</title>
</svelte:head>

<h1>Blog category: {category}</h1>

{#if posts.length}
	<PostsList {posts} />
	<Pagination currentPage={page} totalPosts={total} path="/blog/category/{category}/page" />
{:else}
	<p>
		<strong>Ope!</strong> Sorry, couldn't find any posts in the category "{category}".
	</p>

	<p><a href="/blog">Back to blog</a></p>
{/if}