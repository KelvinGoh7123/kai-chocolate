<script lang="ts">
  import { cinematicMotion } from '../lib/motion/action';
  import SiteHeader from '../lib/components/SiteHeader.svelte';
  import StaticHero from '../lib/components/StaticHero.svelte';
  import Signature from '../lib/components/sections/Signature.svelte';
  import Geometry from '../lib/components/sections/Geometry.svelte';
  import PerfectBreak from '../lib/components/sections/PerfectBreak.svelte';
  import LiquidIndulgence from '../lib/components/sections/LiquidIndulgence.svelte';
  import FinalReveal from '../lib/components/sections/FinalReveal.svelte';
  import SiteFooter from '../lib/components/SiteFooter.svelte';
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

<div class="campaign" use:cinematicMotion>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <StaticHero />
    <Signature />
    <!-- The signature sequence: on wide screens with motion, Geometry holds while the broken
         bar cuts in over it as a full-screen stage. Elsewhere this wrapper changes nothing. -->
    <div class="break-sequence">
      <Geometry />
      <PerfectBreak />
    </div>
    <LiquidIndulgence />
    <FinalReveal />
  </main>
  <SiteFooter />
</div>

<style>
  .campaign {
    display: contents;
  }
  /* KAI V2.6 signature sequence, enabled by the motion runtime only (wide screens, motion
     allowed). Geometry sticks with its last row on screen (--hold-top is set from its height)
     through an 80vh runway in which the room goes dark around the bar and the broken bar cuts
     in as a full-screen stage; then the break chapter rises on native scroll and the stage
     settles into its plate. Nothing interactive is ever held: the Tasting Ritual scrolls
     normally and its marks wait until the photograph is in its plate. */
  :global(.campaign[data-cut='on'] .break-sequence) {
    position: relative;
  }
  :global(.campaign[data-cut='on'] #geometry) {
    position: sticky;
    top: var(--hold-top, 0px);
    z-index: 0;
  }
  :global(.campaign[data-cut='on'] #break) {
    position: relative;
    z-index: 1;
    min-height: 100vh;
    margin-top: var(--cut-runway);
    overflow-x: clip;
  }
  /* The bar and its closing line stay lit while the room around them goes dark. */
  :global(.campaign[data-cut='on'] .geometry-image),
  :global(.campaign[data-cut='on'] .geometry-caption) {
    position: relative;
    z-index: 1;
  }
  :global(.campaign[data-cut='on'] .tasting-photo[data-staging] .tasting-mark) {
    opacity: 0;
  }
  /* The stage is a picture, never a target: nothing beneath it is ever blocked. */
  :global(.campaign[data-cut='on'] .tasting-photo[data-staging]) {
    pointer-events: none;
  }
  .break-sequence {
    --cut-runway: 80vh;
  }
</style>
