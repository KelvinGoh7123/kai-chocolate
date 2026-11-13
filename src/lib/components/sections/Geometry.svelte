<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="geometry" class="geometry chapter" aria-labelledby="geometry-title">
  <div class="geometry-copy frame">
    <h2 id="geometry-title">The geometry</h2>
    <p>
      Angular planes catch the light. A faceted surface gives the chocolate its distinctive
      silhouette.
    </p>
  </div>
  <figure class="geometry-image frame">
    <ProductImage image="whole" sizes="90vw" />
    <figcaption>The surface, before the break.</figcaption>
  </figure>
</section>

<style>
  .geometry {
    padding-top: 0;
  }
  .geometry-copy {
    display: grid;
    grid-template-columns: 7fr 3fr;
    gap: 8%;
    align-items: end;
  }
  .geometry-copy p {
    max-width: 32ch;
  }
  .geometry-image {
    margin-top: 4rem;
  }
  figcaption {
    font-size: 1rem;
    margin-top: 1.25rem;
  }
  @media (max-width: 700px) {
    .geometry-copy {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
    .geometry-image {
      margin-top: 2.5rem;
      padding-inline: 0;
    }
    figcaption {
      padding-inline: var(--gutter);
    }
  }
</style>
