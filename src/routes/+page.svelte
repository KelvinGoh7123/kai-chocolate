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
    <!-- The signature sequence: on wide screens with motion, Geometry holds still while the
         break slides over it behind a copper seam. Elsewhere this wrapper changes nothing. -->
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
  /* KAI V2.5 signature sequence, enabled by the motion runtime only (wide screens, motion
     allowed). Geometry sticks with its last row on screen (--hold-top is set from its height),
     a short runway lets the anticipation play, then the break chapter slides over it on native
     scroll. Nothing interactive is ever held: the Tasting Ritual scrolls normally. */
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
  :global(.campaign[data-cut='on'] .break-cut) {
    display: block;
    position: absolute;
    inset: auto 0 100% 0;
    height: var(--cut-rise);
    transform-origin: 50% 100%;
    pointer-events: none;
    /* The copper edge: the espresso wedge inside leaves a 2px band along the diagonal. */
    background: var(--color-copper);
    clip-path: polygon(0 0, 100% 100%, 0 100%);
  }
  :global(.campaign[data-cut='on'] .break-cut > span) {
    position: absolute;
    inset: 0;
    background: var(--color-espresso);
    clip-path: polygon(0 2px, 100% calc(100% + 2px), 0 calc(100% + 2px));
  }
  .break-sequence {
    --cut-runway: 35vh;
    --cut-rise: 16vh;
  }
</style>
