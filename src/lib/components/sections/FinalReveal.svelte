<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="reveal" class="reveal chapter" aria-labelledby="reveal-title">
  <div class="reveal-layout frame">
    <span class="chapter-mark reveal-folio"><b>V</b> The complete bar</span>
    <h2 id="reveal-title">Crafted for the Moment.</h2>
    <figure class="reveal-image">
      <ProductImage
        image="master"
        sizes="(max-width: 1023px) 100vw, (max-width: 1500px) 90vw, 84rem"
        fit="cover"
      />
    </figure>
    <div class="reveal-copy">
      <p>KAI Chocolate &#8212; Midnight Caramel</p>
    </div>
  </div>
</section>

<style>
  /* The closing shot: a title card, the complete product at full frame width, then the
     product line. The copper KAI end card follows in the footer, so no second wordmark here. */
  .reveal {
    container-type: inline-size;
    background: var(--color-cream);
    color: var(--color-espresso);
    color-scheme: light;
    padding-block: clamp(3rem, 5vw, 4.5rem) clamp(2.5rem, 4vw, 3.75rem);
  }
  .reveal-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    text-align: center;
  }
  .reveal-folio {
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: clamp(0.75rem, 1.5vw, 1.25rem);
    color: var(--color-cocoa);
  }
  .reveal-folio::after {
    content: '';
    width: clamp(2rem, 4vw, 3.5rem);
    height: 1px;
    background: currentColor;
  }
  h2 {
    font-size: clamp(2.85rem, 1.5rem + 4.4vw, 6.75rem);
    line-height: 0.95;
    max-width: 16ch;
    text-wrap: balance;
  }
  /* Unframed and as wide as the editorial frame: the product, not a mount, carries the end.
     The full source ratio is kept wherever the frame is wide enough to show the bar large. */
  .reveal-image {
    /* Capped so the title card and the whole shot share one 1080px-tall screen. */
    width: min(100%, 84rem);
    margin-top: clamp(1.5rem, 3vw, 2.75rem);
    aspect-ratio: 1672 / 941;
    overflow: clip;
  }
  .reveal-copy {
    display: grid;
    justify-items: center;
    max-width: 100%;
    overflow-wrap: anywhere;
    margin-top: clamp(1.25rem, 2.25vw, 2rem);
    min-width: 0;
  }
  p {
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  @container (min-width: 60rem) {
    h2 {
      max-width: none;
    }
  }
  /* Phones and tablets: the shot runs edge to edge and closes in on the wrapper, bar and
     broken pieces, which would otherwise shrink to a thin strip of the wide source. */
  /* A media query, not a container query: the crop depends on the screen, not on text size. */
  @media (max-width: 63.99rem) {
    .reveal-image {
      width: calc(100% + 2 * var(--gutter));
      margin-inline: calc(-1 * var(--gutter));
      aspect-ratio: 1.3;
    }
  }
  @container (max-width: 30rem) {
    p {
      letter-spacing: 0.06em;
    }
  }
</style>
