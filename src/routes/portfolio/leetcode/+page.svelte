<script lang="ts">
  import data from '#lib/data/leetcode.json';
  // prettier-ignore
  import { Dropdown, Modal, Search, Radio, Button, } from "flowbite-svelte";
  // prettier-ignore
  import { FilterOutline, } from "flowbite-svelte-icons";
  import { Document } from 'flexsearch';
  import type { SubmissionData } from './[slug]/+page.js';
  import CodLeetcode from '#lib/components/Leetcode.svelte';
  import { resolve } from '$app/paths';

  let submissions: SubmissionData = $state({
    html_content: 'Awaiting code',
    submissions: [
      {
        time: 0,
        language: 'py',
        runtime: 0,
        memory: 0.0,
        accepted: true,
        code_content: 'Awaiting code'
      }
    ]
  });
  const cache = new Map<string, SubmissionData>();

  async function loadSubmission(id: string) {
    if (cache.has(id)) {
      submissions = cache.get(id)!;
      return;
    }
    try {
      const res = await fetch(`/leetcode/${id}.json`);
      submissions = await res.json();
    } catch (e) {
      console.error('Failed to load submission', e);
    }
  }

  const DIFFICULTY = {
    All: 0,
    Easy: 1,
    Medium: 2,
    Hard: 3
  } as const;

  const difficultyColors: Record<string, string> = {
    Hard: 'text-red-400',
    Medium: 'text-orange-300',
    Easy: 'text-green-400'
  };

  let identifier: string = $state('1');
  let defaultModal: boolean = $state(false);

  async function openDialog(id: string) {
    identifier = id;
    defaultModal = true;
    await loadSubmission(id);
  }
  let searchQuery = $state('');
  let Difficulty_filter = $state(DIFFICULTY.All);

  type Problem = {
    id: string;
    title: string;
    difficulty: string;
  };

  const index = new Document<Problem>({
    document: {
      id: 'id',
      index: ['id', 'title'],
      store: true
    },
    tokenize: 'forward'
  });

  Object.entries(data).forEach(([key, value]) => {
    index.add({ id: key, title: value.title, difficulty: value.difficulty });
  });

  const filteredEntries = $derived(() => {
    const entries = Object.entries(data) as [string, (typeof data)[keyof typeof data]][];

    const diffFiltered =
      Difficulty_filter === DIFFICULTY.All
        ? entries
        : entries.filter(([, v]) => v.difficulty === Object.keys(DIFFICULTY)[Difficulty_filter]);

    if (!searchQuery.trim()) return diffFiltered;

    const results = index.search(searchQuery, {
      index: ['id', 'title'],
      enrich: true
    });
    const matchedIds = new Set(results.flatMap((r) => r.result.map((item) => String(item.id))));

    return diffFiltered.filter(([key]) => matchedIds.has(key));
  });
</script>

<h2>Leetcode Submissions</h2>
<hr />
<br />
<p>
  Here serves all of my {Object.keys(data).length} Leetcode Submissions.
  <a class="link-primary" title="Leetcode" href="https://leetcode.com/u/nickolasddiaz/"> Leetcode Link </a>
</p>
<br />

<div class="flex flex-wrap items-center justify-between gap-4">
  <Search bind:value={searchQuery} class="w-full md:flex-1" />

  <Button>Filter<FilterOutline class="ms-2 h-6 w-6 text-white" /></Button>
  <Dropdown simple class="*:p-2">
    <li>
      <Radio name="filter" bind:group={Difficulty_filter} value={DIFFICULTY.All}>All</Radio>
    </li>
    <li>
      <Radio name="filter" bind:group={Difficulty_filter} value={DIFFICULTY.Easy}>Easy</Radio>
    </li>
    <li>
      <Radio name="filter" bind:group={Difficulty_filter} value={DIFFICULTY.Medium}>Medium</Radio>
    </li>
    <li>
      <Radio name="filter" bind:group={Difficulty_filter} value={DIFFICULTY.Hard}>Hard</Radio>
    </li>
  </Dropdown>
</div>
<br />
<ul
  class="mx-auto grid list-disc grid-cols-1 space-y-4 rounded-lg bg-zinc-50 p-4 shadow-lg md:grid-cols-2 dark:bg-slate-600"
>
  {#each filteredEntries() as [key, value] (key)}
    <button onclick={() => openDialog(key)}>
      <li
        class="group flex w-full items-center justify-between bg-zinc-100 p-3 text-gray-500 dark:bg-gray-500 dark:text-gray-200"
      >
        <span class="trunca font-xs group-hover:text-secondary-500">
          {key}
        </span>
        <span class="trunca font-xs line-clamp-1 group-hover:text-secondary-500">
          {value.title}
        </span>
        <span class="font-xs font-bold {difficultyColors[value.difficulty]}">
          {value.difficulty}
        </span>
      </li>
      <a href={resolve(`/portfolio/leetcode/${key}` as any)} title={value.title}></a>
    </button>
  {/each}
</ul>

<Modal
  bind:open={defaultModal}
  class="m-0 p-0 h-screen  max-h-none w-screen max-w-none rounded-none border border-solid md:m-auto md:h-[90vh] md:w-[80vw] md:rounded-lg lg:w-[60vw]"
  classes={{ body: 'p-0 flex-1 overflow-x-hidden' }}
  size="none"
>
  {#snippet header()}
    <div class="flex items-center gap-3 ">
    <a
        href={`/portfolio/leetcode/${identifier}`}
        class="rounded-md border-2 border-slate-300 bg-slate-200 p-1 dark:border-slate-500 dark:bg-slate-700 dark:text-white"
        title="External Link"
        target="_blank"
        rel="noopener noreferrer"
      >
        🔗
      </a>
      <h3 class="text-xl font-semibold text-gray-900 dark:text-white ">
        {`${identifier} - ${data[identifier as keyof typeof data]['title']} - ${data[identifier as keyof typeof data]['difficulty']}`}
      </h3>
      
    </div>
  {/snippet}
  {#if defaultModal}
    <CodLeetcode data={submissions}></CodLeetcode>
  {/if}
</Modal>
