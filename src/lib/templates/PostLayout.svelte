<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { PostMetadata } from '../../routes/blog/+page';
  import { year_month__day_formatDate } from '#lib/utils/formatDate.js';

  interface PostMetadataChild extends PostMetadata {
    children: Snippet;
  }

  let { title, date, description, tags, children }: PostMetadataChild = $props();
</script>

<svelte:head>
  <title>{title}</title>
  <meta property="og:title" content={title} />
  <meta name="description" content={description} />
  <meta property="og:description" content={description} />
</svelte:head>

<header>
  <h1 class="dark:text-white">
    {title}
  </h1>
  <time datetime={date} class="block text-sm text-gray-500 dark:text-gray-400">
    {year_month__day_formatDate(new Date(date))}
  </time>

  <div class="mt-4 flex flex-wrap gap-2">
    {#each tags as tag}
      <span
        class="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
      >
        #{tag}
      </span>
    {/each}
  </div>
</header>
<hr />

<article
  class="prose max-w-none overflow-x-auto dark:prose-invert prose-tr:even:bg-gray-50
  dark:prose-tr:even:bg-slate-500 prose-th:bg-gray-100 dark:prose-th:bg-slate-600"
>
  {@render children()}
</article>
