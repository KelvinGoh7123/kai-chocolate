<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="geometry" class="geometry chapter" aria-labelledby="geometry-title">
  <div class="geometry-layout frame">
    <span class="chapter-mark geometry-mark"><b>II</b> Light on the facets</span>
    <h2 id="geometry-title">The geometry</h2>
    <div class="geometry-copy">
      <p>
        Light traces the ridges; shadow settles into the facets. A sculptural surface to explore,
        before the first snap breaks the stillness.
      </p>
      <span class="geometry-caption">Before the break.</span>
    </div>
    <figure class="geometry-image">
      <div class="geometry-window">
        <ProductImage image="canonicalBar" sizes="(max-width: 959px) 90vw, 72vw" />
      </div>
    </figure>
  </div>
</section>

<style>
  .geometry {
    container-type: inline-size;
    background: var(--color-cream);
    color: var(--color-espresso);
    color-scheme: light;
    padding-block: clamp(3.5rem, 7vw, 7rem);
  }
  .geometry-layout {
    display: grid;
    gap: clamp(1.5rem, 3vw, 3rem);
  }
  /* Copper is reserved for dark grounds; cocoa keeps the folio legible on cream. */
  .geometry-mark {
    margin-bottom: calc(-1 * clamp(0.5rem, 1.5vw, 1.5rem));
    color: var(--color-cocoa);
  }
  h2 {
    font-size: min(clamp(3rem, 1.5rem + 9vw, 11.5rem), 24cqi);
    line-height: 0.93;
    text-wrap: initial;
  }
  .geometry-copy {
    max-width: 30ch;
  }
  .geometry-caption {
    display: block;
    margin-top: 1.25rem;
    font-family: var(--font-display);
    font-size: 1.45em;
    line-height: 1.1;
  }
  .geometry-image {
    margin-inline-start: min(5vw, 2rem);
  }
  .geometry-window {
    aspect-ratio: 1672 / 941;
    clip-path: polygon(11% 0, 100% 0, 100% 100%, 0 100%, 0 16%);
  }
  @container (min-width: 60rem) {
    .geometry-layout {
      grid-template-columns: minmax(13rem, 1fr) minmax(0, 3fr);
    }
    h2,
    .geometry-mark {
      grid-column: 1 / -1;
    }
    .geometry-copy {
      padding-top: clamp(0.5rem, 3vw, 3rem);
    }
    .geometry-image {
      margin: 0;
    }
  }
</style>
