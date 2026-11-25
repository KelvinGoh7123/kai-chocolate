<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="reveal" class="reveal chapter" aria-labelledby="reveal-title">
  <div class="reveal-layout frame">
    <span class="chapter-mark reveal-folio"><b>V</b> The complete bar</span>
    <h2 id="reveal-title">Crafted for the Moment.</h2>
    <figure class="reveal-image">
      <ProductImage image="master" sizes="(max-width: 959px) 95vw, 58rem" />
    </figure>
    <div class="reveal-copy">
      <span class="reveal-mark" aria-hidden="true">KAI</span>
      <p>KAI Chocolate &#8212; Midnight Caramel</p>
    </div>
  </div>
</section>

<style>
  /* The closing frame: one centered pause, the complete product, then the signature. */
  .reveal {
    container-type: inline-size;
    background: var(--color-cream);
    color: var(--color-espresso);
    color-scheme: light;
    padding-block: clamp(3.5rem, 6vw, 5.5rem);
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
  /* A fine passe-partout line presents the photograph like a printed campaign plate. */
  .reveal-image {
    width: min(100%, 58rem);
    max-width: 100%;
    margin-top: clamp(1.5rem, 3vw, 2.75rem);
    padding: clamp(0.4rem, 0.9vw, 0.8rem);
    border: 1px solid rgb(97 54 33 / 0.45);
  }
  .reveal-copy {
    display: grid;
    justify-items: center;
    max-width: 100%;
    overflow-wrap: anywhere;
    margin-top: clamp(1.25rem, 2.5vw, 2.25rem);
    min-width: 0;
  }
  .reveal-mark {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    font-size: clamp(2rem, 1.5rem + 1.6vw, 3.25rem);
    letter-spacing: 0.06em;
    line-height: 1;
  }
  .reveal-mark::before,
  .reveal-mark::after {
    content: '';
    flex: 0 1 auto;
    width: clamp(2.5rem, 6vw, 5rem);
    height: 1px;
    background: var(--color-cocoa);
  }
  p {
    margin-top: 0.7rem;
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
  @container (max-width: 30rem) {
    .reveal-mark {
      gap: 0.75rem;
    }
    .reveal-mark::before,
    .reveal-mark::after {
      width: 1.5rem;
    }
    p {
      letter-spacing: 0.06em;
    }
  }
</style>
