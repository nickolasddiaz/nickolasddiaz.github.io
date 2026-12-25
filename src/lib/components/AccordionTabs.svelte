<script lang="ts">
  import { AccordionItem, Accordion, Tabs, TabItem } from 'flowbite-svelte';
  import FullScreenIframe from '#lib/components/FullScreenIframe.svelte';
  import type Accordiontype from '#lib/stores/accordion_tabs_types.ts';
  import CodeBlock from '#lib/components/CodeBlock.svelte';
  import resolveHref from '#lib/utils/resolveHref.js';

  interface Props {
    data: Accordiontype[];
  }
  let { data }: Props = $props();

  function getextention(str: string): string {
    if (str.endsWith('Makefile')) return 'make';
    let exten = str.split('.').pop();
    switch (exten) {
      case 'h':
        return 'cpp';
      case 'pl':
        return 'perl';
      case 's':
        return 'asm';
      case 'rkt':
        return 'racket';
      case 'frag':
        return 'glsl';
      case 'vert':
        return 'glsl';
      case 'm':
        return 'matlab';
      default:
        return exten ?? 'txt';
    }
  }
</script>

<Accordion>
  {#each data as accord (accord.header)}
    <AccordionItem>
      {#snippet header()}{accord.header}{/snippet}
      <Tabs tabStyle="underline" class="overflow-x-auto whitespace-nowrap">
        {#each accord.tab_list as tab (tab.tab_name)}
          <TabItem title={tab.tab_name}>
            {#if tab.isCode}
              {#await fetch(tab.resource).then((res) => res.text())}
                <p>Loading code...</p>
              {:then codeText}
                <div class="max-h-dvh overflow-y-scroll">
                  <CodeBlock code={codeText} lang={getextention(tab.resource)} />
                </div>
              {:catch error}
                <p>Error loading file: {error.message}</p>
              {/await}
            {:else}
              <FullScreenIframe url={tab.resource} />
            {/if}
          </TabItem>
        {/each}
      </Tabs>
    </AccordionItem>
  {/each}
</Accordion>

{#each data as accord (accord.header)}
  {#each accord.tab_list as tab (tab.tab_name)}
    <a href={resolveHref(tab.resource)} title={tab.tab_name}></a>
  {/each}
{/each}
