<script lang="ts">
  import { Tabs, TabItem } from 'flowbite-svelte';
  import { NewspaperOutline, LaptopCodeOutline } from 'flowbite-svelte-icons';
  import type { SubmissionData } from '../../routes/portfolio/leetcode/[slug]/+page.js';
  import CodeBlock from './CodeBlock.svelte';

  let { data }: { data: SubmissionData } = $props();
</script>

<article>
  <div class="flex h-full w-full flex-col pb-64">
    <Tabs tabStyle="underline">
      <TabItem open>
        {#snippet titleSlot()}
          <div class="flex items-center gap-2">
            <NewspaperOutline size="md" />
            Description
          </div>
        {/snippet}
        <p class="text-gray-500 dark:text-gray-200">
          <!-- eslint-disable-next-line svelte/no-at-html-tags -->
          {@html data.html_content}
        </p>
      </TabItem>
      {#each data.submissions as item (item.time)}
        <TabItem>
          {#snippet titleSlot()}
            <div class="flex items-center gap-2">
              <LaptopCodeOutline size="md" />
              <span>{item['language']}</span>
            </div>
          {/snippet}

          <div class="flex gap-4 px-4 pt-3 pb-2 text-sm text-gray-500 dark:text-gray-400">
            <span>{new Date(item['time'] * 1000).toLocaleString()}</span>
            <span>{item['runtime'] === -1 ? '' : item['runtime'] + 's'}</span>
            <span>{item['memory'] === -1 ? '' : item['memory'] + 'MB'}</span>
            <span class={item['accepted'] ? 'text-green-500' : 'text-red-500'}>
              {item['accepted'] ? '✔ Accepted' : '✘ Rejected'}
            </span>
          </div>

          <div class="h-full">
            <CodeBlock code={item['code_content']} lang={item['language']}></CodeBlock>
          </div>
        </TabItem>
      {/each}
    </Tabs>
  </div>
</article>
