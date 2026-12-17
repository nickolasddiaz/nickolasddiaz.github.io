<script lang="ts">
  import data from '#lib/stores/classes/IT.js';
  import AccordionTabs from '#lib/components/AccordionTabs.svelte';
</script>

<h2>IT Classes</h2>
<hr />
<br />
<p>
  Here is all of my projects from my Computer Security, IT fundamentals, ethical hacking, and UNIX administration
  classes
</p>
<br />
<AccordionTabs {data}></AccordionTabs>
