<script lang="ts">
  import data from "#lib/stores/classes/UNIX_administration.js";
  import AccordionTabs from "#lib/components/AccordionTabs.svelte";
  import MainContent from "#lib/components/MainContent.svelte";
</script>

<MainContent>
  <br />
  <h2>System Administration using UNIX</h2>
  <hr />
  <br />
  <p>
    Here is all of my projects from my System Administration using UNIX class at
    Florida Polytechnic University Fall 2026
  </p>
  <br />
  <AccordionTabs {data}></AccordionTabs>
  <br />
  <br />
</MainContent>
