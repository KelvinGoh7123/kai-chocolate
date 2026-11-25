<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="liquid" class="liquid" aria-labelledby="liquid-title">
  <div class="liquid-copy frame">
    <div class="liquid-heading">
      <span class="chapter-mark liquid-mark"><b>IV</b> The lingering moment</span>
      <h2 id="liquid-title">From form to flow</h2>
    </div>
    <p>
      Glossy chocolate folds into sweeping curves. Warm highlights linger on the surface, letting
      the moment last a little longer.
    </p>
  </div>
  <figure class="liquid-image">
    <ProductImage image="liquid" sizes="100vw" />
  </figure>
</section>

<style>
  /* The campaign's one full-bleed photograph: a slow, wide breath before the final frame. */
  .liquid {
    background: var(--color-cocoa);
    padding-top: var(--chapter-space);
  }
  .liquid-copy {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: 1.5rem clamp(2rem, 6vw, 7rem);
    padding-bottom: clamp(2.5rem, 5vw, 5rem);
  }
  .liquid-heading {
    flex: 1 1 22rem;
    min-width: 0;
  }
  .liquid-mark {
    color: var(--color-cream);
  }
  h2 {
    max-width: 11ch;
    font-size: clamp(3.5rem, 1.5rem + 6.4vw, 9rem);
    line-height: 0.92;
  }
  p {
    flex: 0 1 29ch;
    max-width: 29ch;
    padding-bottom: 0.6rem;
  }
  .liquid-image {
    aspect-ratio: 1672 / 941;
    max-height: 88svh;
    overflow: clip;
  }
  .liquid-image :global(img) {
    object-fit: cover;
  }
</style>
