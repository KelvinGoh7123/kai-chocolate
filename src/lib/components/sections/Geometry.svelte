<script lang="ts">
  import ProductImage from '../ProductImage.svelte';

  const sizes = '(max-width: 1023px) 100vw, 96vw';
</script>

<!-- 00:24 — Geometry. The quiet, cream editorial spread: the whole bar, large, then one line of
     copy answered by the closing line that hands over to the break. -->
<section id="geometry" class="geometry chapter" aria-labelledby="geometry-title">
  <div class="geometry-layout frame">
    <span class="chapter-mark geometry-mark"
      ><b data-timecode="24" aria-hidden="true">00:24</b><span>Geometry</span></span
    >
    <h2 id="geometry-title">The geometry</h2>
    <figure class="geometry-image shot">
      <ProductImage image="canonicalBar" {sizes} />
    </figure>
    <div class="geometry-copy">
      <span class="geometry-note">Eight panels. One emboss.</span>
      <p>Light traces the ridges; shadow settles into the facets of a surface still whole.</p>
    </div>
    <p class="geometry-caption">
      Before the break.<span class="geometry-score" aria-hidden="true"></span>
    </p>
  </div>
  <!-- Motion only: the light dims as the break approaches. Transparent at rest. -->
  <div class="geometry-veil" aria-hidden="true"></div>
</section>

<style>
  .geometry {
    position: relative;
    container-type: inline-size;
    background: var(--color-cream);
    color: var(--color-espresso);
    color-scheme: light;
    padding-block: clamp(3.5rem, 7vw, 7rem) clamp(3rem, 6vw, 6rem);
  }
  .geometry-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(1.25rem, 3vw, 2.5rem) clamp(1rem, 3vw, 2.5rem);
  }
  /* Copper is reserved for dark grounds; cocoa keeps the slate legible on cream. */
  .geometry-mark {
    margin-bottom: calc(-1 * clamp(0.5rem, 1.5vw, 1.25rem));
    color: var(--color-cocoa);
  }
  h2 {
    font-size: min(clamp(3rem, 1.5rem + 9vw, 13rem), 22cqi);
    line-height: 0.9;
    letter-spacing: -0.035em;
    text-wrap: initial;
  }
  .geometry-image {
    margin-inline: calc(-1 * var(--gutter));
    aspect-ratio: 1672 / 941;
    overflow: clip;
  }
  .geometry-note {
    display: block;
    margin-bottom: 0.75rem;
    overflow-wrap: anywhere;
    color: var(--color-cocoa);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  .geometry-copy p {
    max-width: 30ch;
  }
  .geometry-caption {
    justify-self: end;
    font-family: var(--font-display);
    font-size: clamp(2.4rem, 1.4rem + 4vw, 6.5rem);
    line-height: 0.95;
    letter-spacing: -0.02em;
    color: var(--color-cocoa);
  }
  /* A copper score line under the closing words: the one mark of the seam that will cut to
     the break. At rest it is drawn in full; motion draws it as the break approaches. */
  .geometry-score {
    display: block;
    height: 1px;
    margin-top: 0.3em;
    background: var(--color-copper);
    transform-origin: right;
  }
  .geometry-veil {
    position: absolute;
    inset: 0;
    background: var(--color-espresso);
    opacity: 0;
    pointer-events: none;
  }
  /* Wide: the whole bar runs from the left edge to the frame's right margin, and the copy and
     the closing line share the row beneath it. */
  @container (min-width: 60rem) {
    .geometry-layout {
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: end;
    }
    .geometry-mark,
    h2,
    .geometry-image {
      grid-column: 1 / -1;
    }
    /* The bar reaches the screen's left edge even past the content width, and stays within one
       screen's height and its own source width, so it is seen whole and never upscaled. */
    .geometry-image {
      --bleed: calc(var(--gutter) + max(0px, (100cqi - var(--content-width)) / 2));
      justify-self: start;
      width: min(100% + var(--bleed), (100svh - 6rem) * 1672 / 941, 1672px);
      margin-inline: calc(-1 * var(--bleed)) 0;
    }
    .geometry-copy {
      padding-bottom: 0.4rem;
    }
  }
</style>
