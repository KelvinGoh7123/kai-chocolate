<script lang="ts">
  import { cinematicMotion } from '../lib/motion/action';
  import SiteHeader from '../lib/components/SiteHeader.svelte';
  import StaticHero from '../lib/components/StaticHero.svelte';
  import Signature from '../lib/components/sections/Signature.svelte';
  import Philosophy from '../lib/components/sections/Philosophy.svelte';
  import Geometry from '../lib/components/sections/Geometry.svelte';
  import PerfectBreak from '../lib/components/sections/PerfectBreak.svelte';
  import Contrast from '../lib/components/sections/Contrast.svelte';
  import LiquidIndulgence from '../lib/components/sections/LiquidIndulgence.svelte';
  import MidnightRitual from '../lib/components/sections/MidnightRitual.svelte';
  import FinalReveal from '../lib/components/sections/FinalReveal.svelte';
  import SiteFooter from '../lib/components/SiteFooter.svelte';
  import ChapterIndex from '../lib/components/ChapterIndex.svelte';
  import { headTags, site } from '../lib/config/site';
</script>

<svelte:head>
  <title>{site.title}</title>
  <!-- Phase 4B: canonical, og:url and the share image wait for a confirmed address and an
       approved image (src/lib/config/site.ts); nothing is published for them until then. -->
  {#each headTags() as tag, index (index)}
    {#if tag.tag === 'link'}
      <link rel={tag.rel} href={tag.href} />
    {:else if 'property' in tag}
      <meta property={tag.property} content={tag.content} />
    {:else}
      <meta name={tag.name} content={tag.content} />
    {/if}
  {/each}
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>

<div class="campaign" use:cinematicMotion>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <StaticHero />
    <Signature />
    <Philosophy />
    <!-- The signature sequence: on wide screens with motion, Geometry holds while the broken
         bar cuts in over it as a full-screen stage. Elsewhere this wrapper changes nothing. -->
    <div class="break-sequence">
      <Geometry />
      <PerfectBreak />
      <!-- V2.9: the copper edge of the diagonal cut, drawn over the screen while the broken
           bar cuts in. A drawing, never a target; absent outside the held sequence. -->
      <svg class="cut-seam" aria-hidden="true" focusable="false">
        <line class="cut-seam-glow" x1="0" y1="0" x2="0" y2="0" />
        <line class="cut-seam-line" x1="0" y1="0" x2="0" y2="0" />
        <!-- V2.11: when the macro breaks, the seam parts into the two edges of the gap. -->
        <line class="cut-seam-far-glow" x1="0" y1="0" x2="0" y2="0" />
        <line class="cut-seam-far" x1="0" y1="0" x2="0" y2="0" />
      </svg>
    </div>
    <Contrast />
    <LiquidIndulgence />
    <MidnightRitual />
    <FinalReveal />
  </main>
  <ChapterIndex />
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
  /* V2.23: the footer passes over the foot of the closing's held screen (FinalReveal.svelte). */
  :global(.campaign[data-plate='hold'] .site-footer) {
    position: relative;
    z-index: 1;
  }
  :global(.campaign[data-cut='on'] .break-sequence) {
    position: relative;
  }
  :global(.campaign[data-cut='on'] #geometry) {
    position: sticky;
    top: var(--hold-top, 0px);
    z-index: 0;
    /* V2.11: the macro covers the screen and its halves part beyond it; the page never
       scrolls sideways to follow them. */
    overflow-x: clip;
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
  :global(.campaign[data-cut='on'] .tasting-photo[data-staging] .tasting-finder),
  :global(.campaign[data-cut='on'] .tasting-photo[data-staging] .tasting-mark) {
    opacity: 0;
  }
  /* The stage is a picture, never a target: nothing beneath it is ever blocked. */
  :global(.campaign[data-cut='on'] .tasting-photo[data-staging]) {
    pointer-events: none;
  }
  /* V2.11: while the broken bar is still a full-screen stage, the chapter's words wait; they
     come up as the stage settles into its plate (--settle-head/-side/-foot, written by the
     runtime from the stage's clearance of each), so no
     heading is ever seen beneath or across the photograph. */
  /* V2.12: the heading rides above the settling photograph's top edge (--settle-lift). */
  :global(.campaign[data-cut='on'] #break :is(.break-mark, #break-title, .break-description)) {
    opacity: var(--settle-head, 1);
    translate: 0 var(--settle-lift, 0px);
  }
  :global(.campaign[data-cut='on'] #break .sensory-notes) {
    opacity: var(--settle-side, 1);
    translate: calc((1 - var(--settle-side, 1)) * 2rem) 0;
  }
  :global(.campaign[data-cut='on'] #break .tasting-caption) {
    opacity: var(--settle-foot, 1);
  }
  .break-sequence {
    --cut-runway: 110vh;
  }
  .cut-seam {
    display: none;
  }
  :global(.campaign[data-cut='on'] .cut-seam) {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 2;
    width: 100%;
    height: 100%;
    overflow: visible;
    opacity: 0;
    pointer-events: none;
  }
  .cut-seam-line,
  .cut-seam-far {
    stroke: #e8a06a;
    stroke-width: 1.25;
  }
  .cut-seam-glow,
  .cut-seam-far-glow {
    stroke: rgb(198 124 72 / 0.22);
    stroke-width: 9;
  }
  /* KAI V2.7 philosophy card, enabled by the motion runtime only (wide screens, motion
     allowed, and only when the card fits one screen). The card holds on screen (CSS sticky)
     through a runway in which the statement assembles and the manifesto is lit word by word
     with the scroll; every moment of the runway changes the type, and it holds no controls. */
  :global(.campaign[data-philosophy='hold'] .philosophy) {
    --philosophy-runway: 50vh;
    height: calc(100vh + var(--philosophy-runway));
  }
  :global(.campaign[data-philosophy='hold'] .philosophy-stage) {
    position: sticky;
    top: 0;
    min-height: 100vh;
    gap: clamp(1rem, 3.2vh, 3.5rem);
    padding-block: clamp(2rem, 6vh, 4rem);
  }
  /* The held card is sized by the screen's height as well as its width, so the whole card,
     horizon included, is on screen at 1024×640 and on a 1366×768 laptop. */
  :global(.campaign[data-philosophy='hold'] .ph-title) {
    font-size: min(clamp(3.3rem, 1rem + 9vw, 11.5rem), 14.5vh);
  }
  :global(.campaign[data-philosophy='hold'] .ph-manifesto) {
    font-size: min(clamp(1.55rem, 1.05rem + 1.35vw, 2.7rem), 3.4vh);
  }
  :global(.campaign[data-philosophy='hold'] .ph-horizon) {
    --peak-height: min(clamp(4.5rem, 3rem + 5vw, 8rem), 11vh);
  }
</style>
