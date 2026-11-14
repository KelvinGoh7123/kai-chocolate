<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="liquid" class="liquid chapter" aria-labelledby="liquid-title">
  <div class="liquid-layout frame">
    <div class="liquid-copy">
      <h2 id="liquid-title">From form to flow</h2>
      <p>
        Glossy chocolate folds into sweeping curves. Warm highlights linger on the surface, letting
        the moment last a little longer.
      </p>
    </div>
    <figure class="liquid-image">
      <ProductImage image="liquid" sizes="(max-width: 700px) 100vw, 60vw" />
    </figure>
  </div>
</section>

<style>
  .liquid {
    background: var(--color-cocoa);
  }
  .liquid-layout {
    display: grid;
    grid-template-columns: 7fr 4fr;
    gap: 7%;
    align-items: center;
  }
  .liquid-copy {
    grid-column: 2;
    grid-row: 1;
  }
  .liquid-image {
    grid-column: 1;
    grid-row: 1;
  }
  h2 {
    font-size: var(--type-heading);
  }
  p {
    margin-top: 2rem;
    max-width: 29ch;
  }
  @media (max-width: 700px) {
    .liquid-layout {
      grid-template-columns: 1fr;
      gap: 2.5rem;
    }
    .liquid-copy {
      grid-column: 1;
      grid-row: 1;
    }
    .liquid-image {
      grid-column: 1;
      grid-row: 2;
      width: 100%;
    }
    h2 {
      font-size: var(--type-heading);
      max-width: 11ch;
    }
  }
</style>
