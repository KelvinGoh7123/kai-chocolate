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
  /* A copper thread continues the opening's "Discover the details" cue into the chapter. */
  .signature::before {
    content: '';
    position: absolute;
    top: 0;
    left: max(var(--gutter), calc((100% - var(--content-width)) / 2 + var(--gutter)));
    width: 1px;
    height: clamp(3rem, 7vw, 7rem);
    background: linear-gradient(to bottom, transparent, var(--color-copper));
  }
  .signature-layout {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 2rem min(2rem, 2.5vw);
    align-items: end;
  }
  .signature-copy {
    grid-column: 1 / 6;
    padding-bottom: clamp(0rem, 3vw, 3rem);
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
