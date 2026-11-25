<script lang="ts">
  import ProductImage from '../ProductImage.svelte';
</script>

<section id="signature" class="signature chapter" aria-labelledby="signature-title">
  <div class="signature-layout frame">
    <div class="signature-copy">
      <span class="chapter-mark"><b>I</b> Shadow and copper</span>
      <h2 id="signature-title">The signature</h2>
      <p>
        Midnight Caramel begins in shadow. Copper lettering catches the light against espresso
        tones, offering a first glimpse of the contrast within.
      </p>
    </div>
    <figure class="signature-image">
      <ProductImage image="canonicalWrapper" sizes="(max-width: 700px) 160vw, 62vw" fit="cover" />
    </figure>
  </div>
</section>

<style>
  .signature {
    position: relative;
    padding-top: clamp(4.5rem, 9vw, 9rem);
    /* The film's warm key light carries into the first editorial chapter. */
    background: radial-gradient(48% 70% at 74% 50%, rgb(97 54 33 / 0.42), transparent 72%);
  }
  .signature-layout {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 2rem min(2rem, 2.5vw);
    align-items: end;
  }
  /* The copy column runs the full chapter height so the copper thread from the opening's
     "Discover the details" cue descends unbroken from the chapter edge into the folio rule. */
  .signature-copy {
    grid-column: 1 / 6;
    align-self: stretch;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding-bottom: clamp(0rem, 3vw, 3rem);
  }
  .signature-copy::before {
    content: '';
    flex: 1 0 clamp(3rem, 7vw, 7rem);
    width: 1px;
    margin-top: calc(-1 * clamp(4.5rem, 9vw, 9rem));
    margin-bottom: 0.9rem;
    background: linear-gradient(to bottom, transparent, var(--color-copper));
  }
  h2 {
    max-width: 8ch;
    font-size: clamp(3.5rem, 1.5rem + 6.4vw, 9rem);
    line-height: 0.92;
  }
  p {
    margin-top: 2rem;
    max-width: 32ch;
    color: rgb(245 230 211 / 0.88);
  }
  .signature-image {
    grid-column: 7 / 13;
    margin-inline-end: calc(-1 * var(--gutter));
    aspect-ratio: 0.92;
  }
  @media (max-width: 700px) {
    .signature-layout {
      grid-template-columns: minmax(0, 1fr);
      gap: 2.5rem;
    }
    .signature-copy,
    .signature-image {
      grid-column: auto;
    }
    .signature-copy {
      padding: 0;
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
