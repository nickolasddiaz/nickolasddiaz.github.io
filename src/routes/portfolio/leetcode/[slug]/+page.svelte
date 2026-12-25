<script lang="ts">
  import type { SubmissionData } from './+page.js';
  import CodLeetcode from '#lib/components/Leetcode.svelte';

  let { data }: { data: SubmissionData } = $props();
</script>

<CodLeetcode {data}></CodLeetcode>
