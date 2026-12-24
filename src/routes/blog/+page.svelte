<script lang="ts">
  import { year_month__day_formatDate } from '#lib/utils/formatDate.js';
  let { data } = $props();
  import { resolve } from '$app/paths';
</script>

<h1 class="dark:text-white">Welcome to My Blog</h1>
<hr />

<div class="grid grid-cols-1 gap-4">
  {#each data.posts as post}
    <a
      href={resolve(('/blog/' + post.slug) as any)}
      class="m-0 rounded-xl border border-primary-320 bg-white p-0 text-center text-gray-700 no-underline transition-colors hover:bg-primary-320/10 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-primary-320/20"
    >
      <div class="inline text-3xl font-medium">{post.title}</div>
      <time datetime={post.date} class="inline text-sm text-gray-500 dark:text-gray-400">
        {year_month__day_formatDate(new Date(post.date))}
      </time>
      <p>{post.description}</p>
    </a>
  {/each}
</div>
