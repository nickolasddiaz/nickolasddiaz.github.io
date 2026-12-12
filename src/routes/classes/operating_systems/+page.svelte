<script lang="ts">
  import data from "#lib/stores/classes/operating_systems.js";
  import AccordionTabs from "#lib/components/AccordionTabs.svelte";
  import MainContent from "#lib/components/MainContent.svelte";
</script>

<MainContent>
  <br />
  <h2>Operating Systems</h2>
  <hr />
  <br />
  <p>
    Here is all of my projects from my Operating Systems class at Florida
    Polytechnic University Fall 2026
  </p>
  <br />
  <AccordionTabs {data}></AccordionTabs>
  <br />
  <br />
</MainContent>
