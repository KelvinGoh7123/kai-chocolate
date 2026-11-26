<script lang="ts">
  import CloseUp from '../CloseUp.svelte';
  import ProductImage from '../ProductImage.svelte';

  const sizes = '(max-width: 700px) 100vw, (max-width: 1023px) 100vw, 75vw';
</script>

<!-- 00:24 — Geometry. The quiet, cream editorial spread: the whole bar, then the emboss. -->
<section id="geometry" class="geometry chapter" aria-labelledby="geometry-title">
  <div class="geometry-layout frame">
    <span class="chapter-mark geometry-mark"
      ><b data-timecode="24" aria-hidden="true">00:24</b><span>Geometry</span></span
    >
    <h2 id="geometry-title">The geometry</h2>
    <figure class="geometry-image shot">
      <ProductImage image="canonicalBar" {sizes} />
    </figure>
    <figure class="geometry-closeup">
      <CloseUp
        image="canonicalBar"
        alt="Close-up of one panel: the KAI emboss between finely ridged and smooth facets."
        x={57}
        y={42}
        zoom={3.1}
        {sizes}
      />
      <figcaption>Eight panels. One emboss.</figcaption>
    </figure>
    <div class="geometry-copy">
      <p>
        Light traces the ridges; shadow settles into the facets. A sculptural surface to explore,
        before the first snap breaks the stillness.
      </p>
    </div>
    <p class="geometry-caption">Before the break.</p>
  </div>
</section>

<style>
  .geometry {
    container-type: inline-size;
    background: var(--color-cream);
    color: var(--color-espresso);
    color-scheme: light;
    padding-block: clamp(3.5rem, 7vw, 7rem) clamp(3rem, 6vw, 6rem);
  }
  .geometry-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(1.25rem, 3vw, 2.5rem) clamp(1rem, 3vw, 2.5rem);
  }
  /* Copper is reserved for dark grounds; cocoa keeps the slate legible on cream. */
  .geometry-mark {
    grid-column: 1 / -1;
    margin-bottom: calc(-1 * clamp(0.5rem, 1.5vw, 1.25rem));
    color: var(--color-cocoa);
  }
  h2 {
    grid-column: 1 / -1;
    font-size: min(clamp(3rem, 1.5rem + 9vw, 13rem), 22cqi);
    line-height: 0.9;
    letter-spacing: -0.035em;
    text-wrap: initial;
  }
  .geometry-image {
    grid-column: 1 / -1;
    margin-inline: calc(-1 * var(--gutter));
    aspect-ratio: 1672 / 941;
    overflow: clip;
  }
  .geometry-closeup {
    align-self: start;
  }
  figcaption {
    margin-top: 0.75rem;
    overflow-wrap: anywhere;
    color: var(--color-cocoa);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  .geometry-copy {
    align-self: start;
  }
  .geometry-copy p {
    max-width: 30ch;
  }
  .geometry-caption {
    grid-column: 1 / -1;
    justify-self: end;
    margin-top: clamp(1rem, 3vw, 3rem);
    font-family: var(--font-display);
    font-size: clamp(2.4rem, 1.4rem + 4vw, 6.5rem);
    line-height: 0.95;
    letter-spacing: -0.02em;
    color: var(--color-cocoa);
  }
  /* Enlarged text on a phone: the close-up and the copy stack. */
  @container (max-width: 15rem) {
    .geometry-layout {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  /* Wide: the whole bar bleeds off the left edge; the close-up and the copy share a column. */
  @container (min-width: 60rem) {
    .geometry-layout {
      grid-template-columns: minmax(0, 3fr) minmax(0, 1fr);
      align-items: start;
    }
    .geometry-image {
      grid-column: 1;
      grid-row: 3 / span 2;
      margin-inline-end: 0;
    }
    .geometry-closeup,
    .geometry-copy {
      grid-column: 2;
    }
    .geometry-closeup {
      grid-row: 3;
    }
    .geometry-copy {
      grid-row: 4;
      align-self: end;
    }
  }
</style>
