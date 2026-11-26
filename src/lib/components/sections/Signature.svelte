<script lang="ts">
  import ProductImage from '../ProductImage.svelte';

  const sizes = '(max-width: 700px) 230vw, (max-width: 1023px) 150vw, 100vw';
</script>

<!-- 00:12 — Anticipation. The sealed wrapper, shot like a monument: the title flanks it. -->
<section id="signature" class="signature" aria-labelledby="signature-title">
  <div class="signature-stage">
    <div class="signature-copy frame">
      <span class="chapter-mark"
        ><b data-timecode="12" aria-hidden="true">00:12</b><span>Anticipation</span></span
      >
      <h2 id="signature-title">
        <span class="title-the">The</span>
        <span class="title-word">signature</span>
      </h2>
    </div>
    <figure class="signature-image shot">
      <ProductImage image="canonicalWrapper" {sizes} fit="cover" />
      <!-- Motion only: the wrapper emerges from the film's darkness. Transparent at rest. -->
      <span class="signature-shade" aria-hidden="true"></span>
    </figure>
  </div>
  <!-- The copy stands beneath the wrapper like a plaque beneath a monument. -->
  <div class="signature-detail frame">
    <div class="signature-text">
      <p>
        Midnight Caramel begins in shadow. Copper lettering catches the light against espresso, a
        first hint of the contrast inside.
      </p>
      <span class="signature-note">Still sealed.</span>
    </div>
  </div>
</section>

<style>
  /* Opaque and above the hero, so the opening can recede beneath this chapter as it rises. */
  .signature {
    position: relative;
    z-index: 1;
    container-type: inline-size;
    overflow-x: clip;
    background: var(--color-espresso);
    padding-block: clamp(3.5rem, 7vw, 7rem) clamp(4rem, 8vw, 8rem);
  }
  .signature-stage {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  h2 {
    font-size: clamp(3.4rem, 1.5rem + 6.6vw, 9.5rem);
    line-height: 0.92;
  }
  .title-word {
    color: var(--color-copper);
  }
  .signature-image {
    position: relative;
    align-self: start;
    min-width: 0;
    aspect-ratio: 4 / 5;
    overflow: clip;
  }
  .signature-shade {
    position: absolute;
    inset: 0;
    background: var(--color-espresso);
    opacity: 0;
    pointer-events: none;
  }
  .signature-detail {
    margin-top: clamp(1.5rem, 3vw, 3rem);
  }
  .signature-text p {
    max-width: 34ch;
    color: rgb(245 230 211 / 0.88);
  }
  .signature-note {
    display: block;
    margin-top: 1rem;
    color: var(--color-copper);
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 1.1rem + 1vw, 2.25rem);
    line-height: 1;
  }
  @media (max-width: 700px) {
    .signature-copy {
      padding-bottom: 1.5rem;
    }
    h2 span {
      display: block;
    }
    .title-word {
      padding-inline-start: 0.6em;
    }
  }
  @media (min-width: 701px) and (max-width: 63.99rem) {
    .signature-copy {
      padding-bottom: 2rem;
    }
    .signature-image {
      aspect-ratio: 4 / 3;
    }
  }
  /* Wide screens: the full-bleed wrapper stands centred and the two words of the title flank
     it in the dark negative space, clear of the package (which spans 37–63% of the frame). */
  @media (min-width: 64rem) {
    .signature-stage {
      grid-template-areas: 'stage';
    }
    .signature-image,
    .signature-copy {
      grid-area: stage;
    }
    .signature-image {
      aspect-ratio: 1672 / 941;
      max-height: 100svh;
      width: 100%;
    }
    .signature-image::after {
      content: '';
      position: absolute;
      inset: 0;
      background:
        linear-gradient(90deg, rgb(22 10 7 / 0.55), transparent 30% 70%, rgb(22 10 7 / 0.55)),
        linear-gradient(to bottom, rgb(22 10 7 / 0.35), transparent 22%);
      pointer-events: none;
    }
    .signature-copy {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: minmax(0, 1fr) 34% minmax(0, 1fr);
      grid-template-rows: auto 1fr;
      width: 100%;
      max-width: none;
      padding-block: clamp(2rem, 4vw, 4rem);
    }
    .chapter-mark {
      grid-column: 1;
    }
    h2 {
      grid-column: 1 / -1;
      grid-row: 2;
      align-self: center;
      display: grid;
      grid-template-columns: subgrid;
      font-size: clamp(4rem, 7.4vw, 9.5rem);
    }
    .title-the {
      grid-column: 1;
      justify-self: end;
    }
    .title-word {
      grid-column: 3;
      justify-self: start;
    }
    /* The plaque shares the stage's columns: it stands under the wrapper, between the two
       words of the title. */
    .signature-detail {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 34% minmax(0, 1fr);
      width: 100%;
      max-width: none;
    }
    .signature-text {
      grid-column: 2;
    }
  }
</style>
