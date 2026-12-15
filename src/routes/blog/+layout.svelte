<script lang="ts">
  import type { Snippet } from 'svelte';
  import { resolve } from '$app/paths';

  let { children }: { children: Snippet } = $props();
</script>

<nav class="flex items-center justify-between">
  <a href={resolve('/')} class="text-sm font-medium text-gray-600 hover:text-gray-900"> &larr; Home </a>
  <a href={resolve('/blog')} class="text-sm font-medium text-gray-600 hover:text-gray-900"> All Posts </a>
</nav>
<br />

<main class="prose max-w-none prose-slate">
  {@render children()}
</main>
