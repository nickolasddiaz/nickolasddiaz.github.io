<script lang="ts">
  import data from '#lib/stores/classes/senior_design.js';
  import AccordionTabs from '#lib/components/AccordionTabs.svelte';
</script>

<h2>Senior Design</h2>
<hr />
<br />
<p>
  Here is all my work from my senior design class at Florida Polytechnic University from Fall 2025 to Spring 2026.
  Archived <a class="link-primary" href="https://archive.org/details/specialist-matching">here</a>
</p>
<br />
<AccordionTabs {data}></AccordionTabs>
