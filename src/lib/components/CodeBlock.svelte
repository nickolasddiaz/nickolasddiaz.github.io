<script lang="ts">
  import { highlightCode } from '#lib/utils/shiki.js';

  let { code, lang = 'text' }: { code: string; lang?: string } = $props();

  let htmlPromise = $derived(highlightCode(code, lang));
  let copied = $state(false);

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    copied = true;
    window.setTimeout(() => (copied = false), 2000);
  }
</script>

<div class="relative mt-0 pt-0 [&_code]:whitespace-pre-wrap [&_pre]:wrap-break-word [&_pre]:whitespace-pre-wrap">
  {#await htmlPromise}
    <pre><code>{code}</code></pre>
  {:then html}
    <button
      type="button"
      class="absolute top-2 right-2 z-1 rounded-md border-2 border-slate-300 bg-slate-200 p-1 dark:border-slate-500 dark:bg-slate-700 dark:text-white"
      aria-label="Copy code"
      title="Copy code"
      onclick={copyCode}
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>

    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html html}
  {:catch error}
    <p>Error: {error.message}</p>
  {/await}
</div>
