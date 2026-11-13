<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="break" class="perfect-break" aria-labelledby="break-title">
  <div class="break-layout">
    <div class="break-copy">
      <h2 id="break-title">The perfect break</h2>
      <p>Beneath the dark chocolate shell: caramel and roasted almond pieces.</p>
    </div>
    <figure class="break-image"><ProductImage image="break" sizes="100vw" /></figure>
  </div>
</section>

<style>
  .perfect-break {
    container-type: inline-size;
    padding-bottom: var(--chapter-space);
  }
  .break-layout {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  .break-copy {
    display: contents;
  }
  h2 {
    grid-row: 1;
    max-width: 12ch;
    margin: 0 var(--gutter) 1.5rem;
  }
  .break-image {
    grid-row: 2;
  }
  p {
    grid-row: 3;
    width: min(100%, 42rem);
    margin-left: auto;
    padding: 1.5rem var(--gutter) 0;
  }
  @container (min-width: 68rem) {
    h2 {
      position: absolute;
      z-index: 1;
      top: 3cqi;
      left: var(--gutter);
      margin: 0;
      max-width: 9ch;
      font-size: clamp(3.5rem, 7.5cqi, 9rem);
    }
    .break-layout::before {
      content: '';
      position: absolute;
      z-index: 1;
      inset: 0 auto auto 0;
      width: 48%;
      aspect-ratio: 1.9;
      background: radial-gradient(ellipse 100% 100% at 0 0, rgb(22 10 7 / 0.85), transparent 90%);
      pointer-events: none;
    }
  }
</style>
