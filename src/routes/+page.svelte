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
    <Geometry />
    <PerfectBreak />
    <LiquidIndulgence />
    <FinalReveal />
  </main>
  <SiteFooter />
</div>

<style>
  .campaign {
    display: contents;
  }
</style>
