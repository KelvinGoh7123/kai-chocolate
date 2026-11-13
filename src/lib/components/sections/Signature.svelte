<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="signature" class="signature chapter frame" aria-labelledby="signature-title">
  <div class="signature-copy">
    <h2 id="signature-title">The signature</h2>
    <p>
      Midnight Caramel. A dark chocolate bar with caramel and roasted almonds, wrapped in the warmth
      of copper.
    </p>
    <p class="quiet-note">A contrast, inside and out.</p>
  </div>
  <figure class="signature-image">
    <ProductImage image="packaging" sizes="(max-width: 700px) 160vw, 75vw" fit="cover" />
  </figure>
</section>

<style>
  .signature {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 2rem;
    align-items: center;
  }
  .signature-copy {
    grid-column: 1 / 5;
  }
  h2 {
    max-width: 8ch;
  }
  p {
    margin-top: 2rem;
    max-width: 32ch;
  }
  .quiet-note {
    color: var(--color-copper);
    font-size: 1rem;
  }
  .signature-image {
    grid-column: 6 / 13;
    aspect-ratio: 1.08;
  }
  @media (max-width: 700px) {
    .signature {
      grid-template-columns: 1fr;
      gap: 2.5rem;
    }
    .signature-copy,
    .signature-image {
      grid-column: auto;
    }
    h2 {
      max-width: none;
    }
    p {
      max-width: 34ch;
      margin-top: 1.5rem;
    }
    .signature-image {
      width: 90%;
      margin-left: auto;
      aspect-ratio: 0.9;
    }
  }
</style>
