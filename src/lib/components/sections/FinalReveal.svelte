<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="reveal" class="reveal chapter" aria-labelledby="reveal-title">
  <div class="reveal-copy frame">
    <h2 id="reveal-title">Crafted for the Moment.</h2>
    <p>KAI Chocolate — Midnight Caramel</p>
  </div>
  <figure class="reveal-image"><ProductImage image="master" sizes="100vw" /></figure>
</section>

<style>
  .reveal {
    padding-bottom: 0;
  }
  .reveal-copy {
    text-align: center;
    padding-bottom: 4rem;
  }
  h2 {
    max-width: 14ch;
    margin-inline: auto;
  }
  p {
    margin-top: 1.75rem;
  }
  @media (max-width: 700px) {
    .reveal-copy {
      padding-bottom: 2.5rem;
    }
    h2 {
      max-width: 12ch;
    }
  }
</style>
