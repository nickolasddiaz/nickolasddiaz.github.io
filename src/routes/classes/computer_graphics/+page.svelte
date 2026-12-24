<script lang="ts">
  import data from '#lib/stores/classes/computer_graphics.js';
  import AccordionTabs from '#lib/components/AccordionTabs.svelte';
</script>

<h2>Computer Graphics/Game Design 1</h2>
<hr />
<br />
<p>Here are my projects from my class, computer graphics at Florida Poly Spring 2026</p>
<p>
  In addition Game Design 1 at Spring 2026. Due to Godot C# 4.7 not having web exports, a video was played in its place.
</p>
<a class="link-primary" href="https://archive.org/details/game-design-1-work">Game Design 1 Archive</a>
<br />
<AccordionTabs {data}></AccordionTabs>
