<script lang="ts">
  import data from "#lib/stores/classes/computer_animation.js";
  import AccordionTabs from "#lib/components/AccordionTabs.svelte";
  import MainContent from "#lib/components/MainContent.svelte";
</script>

<MainContent>
  <br />
  <h2>Computer Animation</h2>
  <hr />
  <br />
  <p>
    Here is all of my projects from my Computer Animation class at Florida
    Polytechnic University Fall 2026. <a
      class="link-primary"
      href="https://archive.org/details/solaris-spam-email">My final project</a
    >
    <a
      class="link-primary"
      href="https://archive.org/details/computer-animation-work">My Work</a
    >
  </p>
  <br />
  <AccordionTabs {data}></AccordionTabs>
  <br />
  <br />
</MainContent>
