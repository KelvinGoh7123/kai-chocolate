<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="reveal" class="reveal chapter" aria-labelledby="reveal-title">
  <div class="reveal-layout frame">
    <div class="reveal-copy">
      <h2 id="reveal-title">Crafted for the Moment.</h2>
      <p>KAI Chocolate &#8212; Midnight Caramel</p>
    </div>
    <figure class="reveal-image">
      <ProductImage image="master" sizes="(max-width: 925px) 100vw, 65vw" />
    </figure>
  </div>
</section>

<style>
  .reveal {
    padding-block: clamp(4rem, 7vw, 8rem);
  }
  .reveal-layout {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 2.5rem;
  }
  .reveal-copy {
    flex: 1 1 20rem;
  }
  .reveal-image {
    flex: 2 1 30rem;
    min-width: 0;
  }
  h2 {
    font-size: clamp(3.5rem, 5.2vw, 6.25rem);
    max-width: 14ch;
  }
  p {
    margin-top: 1.75rem;
  }
</style>
