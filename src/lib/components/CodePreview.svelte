<script lang="ts">
  import { onMount } from 'svelte';
  import CodeBlock from '#lib/components/CodeBlock.svelte';

  interface Props {
    title: string;
    code: [string, string, string][];
  }

  let { title, code }: Props = $props();
  let codeText = $state<Record<string, string>>({});
  let loadErrors = $state<Record<string, string>>({});

  onMount(() => {
    for (const [, file_src, lang] of code) {
      if (lang !== '') {
        fetch(file_src)
          .then((res) => res.text())
          .then((text) => (codeText[file_src] = text))
          .catch((error: Error) => (loadErrors[file_src] = error.message));
      }
    }
  });
</script>

<div class="flex w-full flex-wrap">
  {#each code as [file_title, file_src, lang], index}
    <div class="contents">
      <input class="peer hidden" type="radio" name={title} id={file_title + title} checked={index === 0} />
      <label
        class="cursor-pointer border-b-2 border-slate-200 px-5 py-3 text-slate-500
        peer-checked:border-slate-600 peer-checked:font-bold peer-checked:text-slate-600"
        for={file_title + title}
      >
        {file_title}
      </label>
      <div
        class="order-1 mt-6 hidden h-125 w-full overflow-scroll overflow-x-clip rounded-lg border-2 border-slate-400 peer-checked:block"
      >
        {#if lang == ''}
          <iframe src={file_src} {title} class="h-full w-full"></iframe>
        {:else if loadErrors[file_src]}
          <p>Error loading file: {loadErrors[file_src]}</p>
        {:else if codeText[file_src] !== undefined}
          <CodeBlock code={codeText[file_src]} {lang} />
        {:else}
          <p>Loading code...</p>
        {/if}
      </div>
    </div>
  {/each}
</div>
<br />
