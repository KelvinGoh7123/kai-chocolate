<script lang="ts">
  import { resolve } from '$app/paths';
</script>

<svelte:head>
  <title>KAI Chocolate — Midnight Caramel</title>
  <meta
    name="description"
    content="KAI Chocolate — Midnight Caramel. Crafted for the Moment. A fictional chocolate brand and personal portfolio project."
  />
  <meta name="theme-color" content="#160A07" />
  <meta property="og:title" content="KAI Chocolate — Midnight Caramel" />
  <meta
    property="og:description"
    content="Crafted for the Moment. A fictional chocolate brand and personal portfolio project."
  />
  <meta property="og:type" content="website" />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>

<div class="site-shell">
  <header class="site-header">
    <a class="wordmark" href={resolve('/')} aria-label="KAI Chocolate home">KAI Chocolate</a>
  </header>

  <main id="main" tabindex="-1" class="foundation">
    <div class="intro">
      <h1>Midnight Caramel</h1>
      <p class="tagline">Crafted for the Moment.</p>
      <p class="project-note">A cinematic chocolate study, taking shape.</p>
    </div>
  </main>

  <footer class="site-footer">
    <p>KAI Chocolate</p>
    <p>Fictional brand. Personal portfolio project.</p>
  </footer>
</div>
