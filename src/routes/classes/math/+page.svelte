<script lang="ts">
  import data from '#lib/stores/classes/math.js';
  import AccordionTabs from '#lib/components/AccordionTabs.svelte';
</script>

<h2>Math Classes</h2>
<hr />
<br />
<p>Here is all of my labs/reports from my statistics, physics, chemistry and computational linear algebra classes.</p>
<br />
<AccordionTabs {data}></AccordionTabs>
