<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="reveal" class="reveal chapter" aria-labelledby="reveal-title">
  <div class="reveal-layout frame">
    <h2 id="reveal-title">Crafted for the Moment.</h2>
    <figure class="reveal-image">
      <ProductImage image="master" sizes="(max-width: 959px) 95vw, 76vw" />
    </figure>
    <div class="reveal-copy">
      <span class="reveal-mark" aria-hidden="true">KAI</span>
      <p>KAI Chocolate &#8212; Midnight Caramel</p>
    </div>
  </div>
</section>

<style>
  .reveal {
    container-type: inline-size;
    background: var(--color-cream);
    color: var(--color-espresso);
    color-scheme: light;
    padding-block: clamp(2.75rem, 6vw, 6rem);
  }
  .reveal-layout {
    display: grid;
    align-items: end;
    gap: clamp(1.25rem, 2.75vw, 3rem);
  }
  h2 {
    font-size: clamp(2.85rem, 1.5rem + 5.6vw, 8.5rem);
    line-height: 0.93;
    max-width: 16ch;
    text-wrap: balance;
  }
  .reveal-image {
    margin-inline: calc(-0.5 * var(--gutter));
  }
  .reveal-copy {
    justify-self: end;
    text-align: right;
    min-width: 0;
  }
  .reveal-mark {
    display: block;
    font-size: clamp(2.25rem, 1.5rem + 3vw, 5.5rem);
    letter-spacing: -0.075em;
    line-height: 1;
  }
  p {
    margin-top: 0.6rem;
    font-size: 1rem;
  }
  @container (min-width: 60rem) {
    .reveal-layout {
      grid-template-columns: minmax(9rem, 1fr) minmax(0, 4fr);
    }
    h2 {
      grid-column: 1 / -1;
      max-width: none;
    }
    .reveal-image {
      grid-column: 2;
      grid-row: 2;
      margin: 0;
    }
    .reveal-copy {
      grid-column: 1;
      grid-row: 2;
      justify-self: start;
      text-align: left;
    }
  }
</style>
