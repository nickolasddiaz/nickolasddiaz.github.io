<script lang="ts">
  import title_from_url from '#lib/utils/title_from_url.js';

  interface Props {
    url: string;
  }
  let { url = '/' }: Props = $props();
</script>

<div class="relative flex h-screen w-full flex-col overflow-hidden">
  <a
    href={url}
    class="absolute top-2 right-2 z-1 rounded-md border-2 border-slate-300 bg-slate-200 p-1 dark:border-slate-500 dark:bg-slate-700 dark:text-white"
    title="External Link"
    target="_blank"
  >
     🔗
  </a>
  <div class="w-full grow overflow-auto [-webkit-overflow-scrolling:touch]">
    <iframe title={title_from_url(url)} src={url + '#zoom=FitW'} class="h-full w-px min-w-full border-none"></iframe>
  </div>
</div>
