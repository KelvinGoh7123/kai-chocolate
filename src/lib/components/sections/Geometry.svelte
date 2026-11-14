<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="geometry" class="geometry chapter" aria-labelledby="geometry-title">
  <div class="geometry-layout frame">
    <div class="geometry-copy">
      <h2 id="geometry-title">The geometry</h2>
      <p>
        Light traces the ridges; shadow settles into the facets. A sculptural surface to explore,
        before the first snap breaks the stillness.
      </p>
    </div>
    <figure class="geometry-image">
      <div class="geometry-window">
        <ProductImage image="whole" sizes="(max-width: 895px) 100vw, 65vw" fit="cover" />
      </div>
      <figcaption>Before the break.</figcaption>
    </figure>
  </div>
</section>

<style>
  .geometry {
    container-type: inline-size;
    padding-top: 0;
  }
  .geometry-layout {
    display: grid;
    gap: 2.5rem;
    align-items: center;
  }
  .geometry-copy p {
    margin-top: 1.5rem;
    max-width: 26ch;
  }
  .geometry-window {
    aspect-ratio: 1672 / 941;
  }
  figcaption {
    font-size: 1rem;
    margin-top: 1.25rem;
  }
  @container (max-width: 43.75rem) {
    .geometry-image {
      margin-inline: calc(-1 * var(--gutter));
    }
    figcaption {
      padding-inline: var(--gutter);
    }
  }
  @container (min-width: 56rem) {
    .geometry-layout {
      grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr);
      gap: 5cqi;
    }
    .geometry-image {
      grid-column: 1;
      grid-row: 1;
    }
    .geometry-copy {
      grid-column: 2;
      grid-row: 1;
    }
    h2 {
      max-width: 8ch;
    }
    .geometry-window {
      aspect-ratio: 2.15;
    }
  }
</style>
