<script lang="ts">
  import data from "#lib/stores/classes/computer_security.js";
  import AccordionTabs from "#lib/components/AccordionTabs.svelte";
  import MainContent from "#lib/components/MainContent.svelte";
</script>

<MainContent>
  <br />
  <h2>Computer Security</h2>
  <hr />
  <br />
  <p>
    Here is all of my projects from my Computer Security class at Florida
    Polytechnic University Fall 2025
  </p>
  <br />
  <AccordionTabs {data}></AccordionTabs>
  <br />
  <br />
</MainContent>
