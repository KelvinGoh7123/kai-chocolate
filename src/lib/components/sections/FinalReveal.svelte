<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<!-- 05 — The moment. The last shot of the commercial: the complete product at full screen
     width, then the end slate on black: the line, then the copper KAI lockup. -->
<section id="reveal" class="reveal" aria-labelledby="reveal-title">
  <div class="reveal-head frame">
    <span class="chapter-mark reveal-folio"
      ><b data-folio="05" aria-hidden="true">05</b><span>The moment</span></span
    >
  </div>
  <figure class="reveal-image shot">
    <ProductImage image="master" sizes="(max-width: 1023px) 135vw, 100vw" fit="cover" />
  </figure>
  <div class="reveal-slate frame">
    <h2 id="reveal-title">
      <span class="word">Crafted</span> <span class="word">for</span>
      <span class="word">the</span> <span class="word">Moment.</span>
    </h2>
    <p class="reveal-copy">
      <span class="reveal-kai">KAI</span>
      <span class="reveal-line">Chocolate &#8212; Midnight Caramel</span>
    </p>
  </div>
</section>

<style>
  .reveal {
    container-type: inline-size;
    padding-block: clamp(1.75rem, 3.5vw, 3.5rem) clamp(4.5rem, 9vw, 9rem);
    /* V2.11: the evening's warmth carries over the cut. The cocoa of the Midnight Ritual
       lingers as a low ember at the top of the last shot instead of a black gap. */
    background: linear-gradient(rgb(68 37 23), transparent min(46vh, 30rem)), var(--color-espresso);
  }
  .reveal-head {
    display: flex;
    justify-content: center;
  }
  .reveal-folio {
    justify-content: center;
  }
  /* Full screen width, unframed. The source ratio is kept wherever the screen is wide. */
  .reveal-image {
    position: relative;
    aspect-ratio: 1672 / 941;
    max-height: 100svh;
    overflow: clip;
  }
  .reveal-image::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, var(--color-espresso), transparent 16%);
    pointer-events: none;
  }
  /* V2.12 the lights go down: as the shot leaves for the end slate, the room darkens from the
     edges in, and the wrapper and the bar at its heart are the last things lit. --dusk is
     written by the motion runtime on wide screens (0 at rest); it only takes light away. */
  .reveal-image::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: radial-gradient(
      70% 85% at 34% 46%,
      rgb(14 7 5 / 0.18) 0%,
      rgb(14 7 5 / 0.5) 55%,
      rgb(14 7 5 / 0.86) 100%
    );
    opacity: var(--dusk, 0);
    pointer-events: none;
  }
  .reveal-slate {
    display: grid;
    justify-items: center;
    margin-top: clamp(1.75rem, 3.5vw, 3.5rem);
    text-align: center;
  }
  h2 {
    max-width: 14ch;
    font-size: clamp(2.85rem, 1.25rem + 5.2vw, 8rem);
    line-height: 0.95;
    text-wrap: balance;
  }
  /* Words are atoms so the closing line can rise word by word; wrapping is unchanged. */
  .word {
    display: inline-block;
  }
  .reveal-copy {
    display: grid;
    justify-items: center;
    gap: 0.6rem;
    max-width: 100%;
    margin-top: clamp(2.5rem, 5vw, 4.5rem);
    min-width: 0;
  }
  /* The end card borrows the wrapper's lockup: copper-foil KAI in a light, tracked sans. The
     foil is a fixed gradient; motion only moves its highlight once (see the motion runtime). */
  .reveal-kai {
    font-size: min(clamp(5rem, 9vw, 10.5rem), 26vw);
    font-weight: 400;
    line-height: 1;
    letter-spacing: 0.12em;
    /* Balances the trailing tracking so the word sits optically centred. */
    padding-inline-start: 0.12em;
    color: var(--color-copper);
  }
  /* The resting highlight sits on the K; every stop stays at least 4.6:1 on espresso. */
  @supports ((background-clip: text) or (-webkit-background-clip: text)) {
    .reveal-kai {
      --foil-x: 55%;
      background: linear-gradient(
          100deg,
          #b06a3c 0%,
          var(--color-copper) 28%,
          #f0c8a0 46%,
          var(--color-copper) 62%,
          #b06a3c 100%
        )
        var(--foil-x) 0 / 220% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }
  .reveal-line {
    max-width: 100%;
    font-size: min(clamp(0.8rem, 0.6rem + 0.5vw, 1.1rem), 4vw);
    font-weight: 600;
    letter-spacing: 0.32em;
    padding-inline-start: 0.32em;
    line-height: 1.5;
    text-transform: uppercase;
    overflow-wrap: anywhere;
  }
  /* Phones and tablets: the shot closes in on the wrapper, bar and broken pieces, which would
     otherwise shrink to a thin strip of the wide source. A media query: the crop depends on
     the screen, not on text size. */
  @media (max-width: 63.99rem) {
    .reveal-image {
      aspect-ratio: 1.3;
    }
  }
  @container (min-width: 30.01rem) {
    .reveal-line {
      white-space: nowrap;
    }
  }
  @container (max-width: 30rem) {
    .reveal-line {
      letter-spacing: 0.16em;
      padding-inline-start: 0.16em;
    }
  }
</style>
