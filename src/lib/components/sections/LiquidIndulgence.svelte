<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<!-- 04 — Indulgence. The one immersive breath: the title is set inside the shot, in the
     dark air above the wave, and the photograph runs the full width of the screen. -->
<section id="liquid" class="liquid" aria-labelledby="liquid-title">
  <figure class="liquid-image">
    <ProductImage image="liquid" sizes="(max-width: 700px) 180vw, 100vw" />
  </figure>
  <div class="liquid-copy frame">
    <div class="liquid-heading">
      <span class="chapter-mark liquid-mark"
        ><b data-folio="04" aria-hidden="true">04</b><span>Indulgence</span></span
      >
      <h2 id="liquid-title">From form <span>to flow</span></h2>
    </div>
    <p>
      Glossy chocolate folds into sweeping curves. Warm highlights linger on the surface, letting
      the moment last a little longer.
    </p>
  </div>
</section>

<style>
  .liquid {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    background: var(--color-espresso);
    overflow: clip;
  }
  .liquid-image,
  .liquid-copy {
    grid-area: 1 / 1;
  }
  .liquid-image {
    position: relative;
    align-self: start;
    min-width: 0;
    aspect-ratio: 1672 / 941;
    max-height: 100svh;
    width: 100%;
    overflow: clip;
  }
  .liquid-image :global(img) {
    object-fit: cover;
  }
  /* A scrim from the top keeps the cream title legible over the warm upper glow. V2.14: at
     its foot the wave runs into the cocoa of the evening that follows, so Liquid hands over to
     the Midnight Ritual in one continuous light instead of on a hard horizontal edge. */
  .liquid-image::after {
    content: '';
    position: absolute;
    inset: 0;
    background:
      linear-gradient(to bottom, rgb(22 10 7 / 0.82), rgb(22 10 7 / 0.45) 30%, transparent 50%),
      linear-gradient(to top, var(--color-cocoa), rgb(97 54 33 / 0.55) 12%, transparent 34%);
    pointer-events: none;
  }
  .liquid-copy {
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: start;
    justify-content: space-between;
    align-content: start;
    gap: 1.5rem clamp(2rem, 6vw, 7rem);
    padding-block: clamp(2.5rem, 5vw, 5rem);
  }
  .liquid-heading {
    flex: 1 1 22rem;
    min-width: 0;
  }
  .liquid-mark {
    color: var(--color-cream);
  }
  h2 {
    font-size: clamp(3.5rem, 1.5rem + 6.4vw, 10rem);
    line-height: 0.9;
    text-shadow: 0 0.04em 0.4em rgb(22 10 7 / 0.45);
  }
  h2 span {
    display: block;
    padding-inline-start: 1.1em;
    color: var(--color-copper);
  }
  p {
    flex: 0 1 27ch;
    max-width: 27ch;
    padding-top: 0.5rem;
    color: rgb(245 230 211 / 0.92);
    text-shadow: 0 0.05em 0.6em rgb(22 10 7 / 0.6);
  }
  @media (min-width: 64rem) {
    h2 {
      font-size: clamp(4rem, 1rem + 5.4vw, 8.5rem);
    }
    h2 span {
      display: inline-block;
      padding-inline-start: 0;
    }
  }
  /* Narrow screens: the title reads on espresso, then the wave fills a tall, full-bleed frame. */
  @media (max-width: 63.99rem) {
    .liquid-copy {
      grid-row: 1;
      padding-bottom: 1.75rem;
    }
    .liquid-image {
      grid-row: 2;
      aspect-ratio: 4 / 5;
      max-height: 80svh;
    }
    .liquid-image::after {
      background:
        linear-gradient(to bottom, var(--color-espresso), transparent 18%),
        linear-gradient(to top, var(--color-cocoa), rgb(97 54 33 / 0.55) 10%, transparent 28%);
    }
  }
  @media (min-width: 40rem) and (max-width: 63.99rem) {
    .liquid-image {
      aspect-ratio: 4 / 3;
    }
  }
</style>
