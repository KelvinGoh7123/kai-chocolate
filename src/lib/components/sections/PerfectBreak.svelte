<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="break" class="perfect-break" aria-labelledby="break-title">
  <figure class="break-image"><ProductImage image="break" sizes="100vw" /></figure>
  <div class="break-copy frame">
    <h2 id="break-title">The perfect break</h2>
    <p>
      A dark chocolate shell opens to caramel and roasted almonds. A closer look at what lies
      within.
    </p>
  </div>
</section>

<style>
  .perfect-break {
    padding-bottom: var(--chapter-space);
  }
  .break-copy {
    display: grid;
    grid-template-columns: 7fr 3fr;
    gap: 8%;
    align-items: end;
    padding-top: 3.5rem;
  }
  h2 {
    max-width: 12ch;
  }
  p {
    max-width: 32ch;
  }
  @media (max-width: 700px) {
    .break-copy {
      grid-template-columns: 1fr;
      gap: 1.5rem;
      padding-top: 2rem;
    }
    h2 {
      max-width: 10ch;
    }
  }
</style>
