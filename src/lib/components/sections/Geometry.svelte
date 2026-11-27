<script lang="ts">
  import ProductImage from '../ProductImage.svelte';

  const sizes = '(max-width: 1023px) 100vw, 96vw';
  // Phones frame the emboss in a tall crop of the full photograph; wide screens show it whole.
  const detailSizes = '(max-width: 767px) 180vw, 96vw';
</script>

<!-- 02 — Geometry. The quiet, cream editorial spread: the whole bar, large, then one line of
     copy answered by the closing line that hands over to the break. -->
<section id="geometry" class="geometry chapter" aria-labelledby="geometry-title">
  <div class="geometry-layout frame">
    <span class="chapter-mark geometry-mark"
      ><b data-folio="02" aria-hidden="true">02</b><span>Geometry</span></span
    >
    <h2 id="geometry-title">The geometry</h2>
    <figure class="geometry-image shot">
      <ProductImage image="canonicalBar" {sizes} />
      <!-- V2.9 motion only: a raking light surveys the bar. The lamp only takes light away
           (the photograph's own highlights come up in the band); the ray is a drawn copper
           line, never a highlight painted on the chocolate. Transparent at rest. -->
      <span class="geometry-lamp" aria-hidden="true"></span>
      <span class="geometry-ray" aria-hidden="true"></span>
    </figure>
    <!-- V2.9 motion only: the dark room's annotations, an architect's notes on the held bar.
         The words repeat the chapter's own note, which stays in the copy for every reader. -->
    <div class="geometry-annotations" aria-hidden="true">
      <svg class="geometry-leader" viewBox="0 0 1672 941" preserveAspectRatio="none">
        <circle class="geometry-leader-dot" cx="1064" cy="371" r="5" />
        <path class="geometry-leader-line" d="M1076 368 L1366 300" pathLength="1000" />
      </svg>
      <span class="geometry-annotation geometry-annotation-panels">Eight<br />panels.</span>
      <span class="geometry-annotation geometry-annotation-emboss">One<br />emboss.</span>
    </div>
    <!-- V2.10 The art of detail: KAI-IMG-07, the same bar seen from a hand's breadth away. At
         rest (phones, reduced motion, no JavaScript) it is the chapter's second shot; in the
         held sequence the camera moves into it from the bar's emboss. -->
    <figure class="geometry-detail">
      <div class="geometry-detail-frame">
        <div class="geometry-detail-lens">
          <ProductImage image="surfaceMacro" sizes={detailSizes} />
        </div>
        <!-- V2.11 motion only: the other half of the same photograph (the same download), so
             the macro can break along a groove and part over the broken bar. Never shown at
             rest; each half shows its own side of the line, so nothing is ever doubled. -->
        <div class="geometry-detail-split" aria-hidden="true">
          <ProductImage image="surfaceMacro" sizes={detailSizes} decorative />
        </div>
        <span class="detail-shade" aria-hidden="true"></span>
        <!-- Motion only: the same raking light, now along the engraving; and two leaders that
             point the notes beneath to what they name. Transparent at rest. -->
        <span class="detail-lamp" aria-hidden="true"></span>
        <span class="detail-ray" aria-hidden="true"></span>
        <svg
          class="detail-leaders"
          viewBox="0 0 1672 941"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path class="detail-leader detail-leader-lines" d="M330 941 L330 520" pathLength="1000" />
          <circle class="detail-leader-dot" cx="330" cy="508" r="6" />
          <path
            class="detail-leader detail-leader-emboss"
            d="M1122 941 L1122 668"
            pathLength="1000"
          />
          <circle class="detail-leader-dot" cx="1122" cy="656" r="6" />
        </svg>
      </div>
      <figcaption class="geometry-detail-caption">
        <span class="detail-kicker">The art of detail</span>
        <span class="detail-note detail-note-lines"
          ><b>Fine parallel lines</b> engraved across every other facet.</span
        >
        <span class="detail-note detail-note-emboss"
          ><b>One emboss</b> set into the smooth triangle.</span
        >
      </figcaption>
    </figure>
    <div class="geometry-copy">
      <span class="geometry-note">Eight panels. One emboss.</span>
      <p>Light traces the ridges; shadow settles into the facets of a surface still whole.</p>
    </div>
    <p class="geometry-caption">
      Before the break.<span class="geometry-score" aria-hidden="true"></span>
    </p>
  </div>
  <!-- Motion only: the light dims as the break approaches. Transparent at rest. -->
  <div class="geometry-veil" aria-hidden="true"></div>
</section>

<style>
  .geometry {
    position: relative;
    container-type: inline-size;
    background: var(--color-cream);
    color: var(--color-espresso);
    color-scheme: light;
    padding-block: clamp(3.5rem, 7vw, 7rem) clamp(3rem, 6vw, 6rem);
  }
  .geometry-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(1.25rem, 3vw, 2.5rem) clamp(1rem, 3vw, 2.5rem);
  }
  /* Copper is reserved for dark grounds; cocoa keeps the slate legible on cream. */
  .geometry-mark {
    margin-bottom: calc(-1 * clamp(0.5rem, 1.5vw, 1.25rem));
    color: var(--color-cocoa);
  }
  h2 {
    font-size: min(clamp(3rem, 1.5rem + 9vw, 13rem), 22cqi);
    line-height: 0.9;
    letter-spacing: -0.035em;
    text-wrap: initial;
  }
  .geometry-image {
    margin-inline: calc(-1 * var(--gutter));
    aspect-ratio: 1672 / 941;
    overflow: clip;
  }
  .geometry-note {
    display: block;
    margin-bottom: 0.75rem;
    overflow-wrap: anywhere;
    color: var(--color-cocoa);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  .geometry-copy p {
    max-width: 30ch;
  }
  .geometry-caption {
    justify-self: end;
    font-family: var(--font-display);
    font-size: clamp(2.4rem, 1.4rem + 4vw, 6.5rem);
    line-height: 0.95;
    letter-spacing: -0.02em;
    color: var(--color-cocoa);
  }
  /* A copper score line under the closing words: the one mark of the seam that will cut to
     the break. At rest it is drawn in full; motion draws it as the break approaches. */
  .geometry-score {
    display: block;
    height: 1px;
    margin-top: 0.3em;
    background: var(--color-copper);
    transform-origin: right;
  }
  .geometry-image {
    position: relative;
  }
  /* The survey: --sweep is the ray's position along the 113° axis (the cut's own diagonal,
     at right angles). Behind the ray the band keeps the photograph's light; elsewhere the lamp
     takes a little away. Both are fully transparent until the motion runtime lights them. */
  .geometry-lamp,
  .geometry-ray {
    --sweep: -20%;
    position: absolute;
    inset: 0;
    opacity: 0;
    pointer-events: none;
  }
  /* V2.12: a lighter lamp (was 0.7), so the bar is never muddy while the ray crosses it. */
  .geometry-lamp {
    background: rgb(14 7 5 / 0.5);
    mask-image: linear-gradient(
      113deg,
      #000 calc(var(--sweep) - 38%),
      transparent calc(var(--sweep) - 14%),
      transparent calc(var(--sweep) - 1%),
      #000 calc(var(--sweep) + 4%)
    );
  }
  .geometry-ray {
    background:
      linear-gradient(
        113deg,
        transparent calc(var(--sweep) - 1px),
        rgb(232 160 106 / 0.95) var(--sweep),
        transparent calc(var(--sweep) + 1px)
      ),
      linear-gradient(
        113deg,
        transparent calc(var(--sweep) - 3%),
        rgb(198 124 72 / 0.16) var(--sweep),
        transparent calc(var(--sweep) + 0.6%)
      );
  }
  .geometry-annotations {
    display: none;
  }
  .geometry-veil {
    position: absolute;
    inset: 0;
    background: var(--color-espresso);
    opacity: 0;
    pointer-events: none;
  }
  /* V2.10 The art of detail. At rest it is the chapter's second shot: full bleed and framed on
     the emboss on phones; on wide screens it answers the bar from the other edge of the screen,
     its notes set beside it. */
  .geometry-detail {
    margin-inline: calc(-1 * var(--gutter));
    min-width: 0;
  }
  .geometry-detail-frame {
    position: relative;
    aspect-ratio: 1672 / 941;
    overflow: clip;
    background: var(--color-espresso);
  }
  .geometry-detail-lens {
    position: absolute;
    inset: 0;
  }
  .geometry-detail-lens :global(img),
  .geometry-detail-split :global(img) {
    object-fit: cover;
  }
  .geometry-detail-split {
    position: absolute;
    inset: 0;
    display: none;
    pointer-events: none;
  }
  /* V2.12: the shadow a parting half falls into (a gradient written by the motion runtime
     while the macro breaks; nothing at rest). It only takes light away. */
  .geometry-detail-lens::after,
  .geometry-detail-split::after {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--half-shade, none);
    pointer-events: none;
  }
  /* A floor of shade for the notes, when the detail fills the screen. Transparent at rest. */
  .detail-shade {
    position: absolute;
    inset: auto 0 0;
    height: 46%;
    background: linear-gradient(to top, rgb(10 5 3 / 0.82), rgb(10 5 3 / 0.4) 55%, transparent);
    opacity: 0;
    pointer-events: none;
  }
  .geometry-detail-caption {
    display: grid;
    gap: 0.5rem;
    padding: 1.1rem var(--gutter) 0;
  }
  .detail-kicker {
    color: var(--color-cocoa);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  .detail-note {
    max-width: 30ch;
    font-family: var(--font-display);
    font-size: clamp(1.4rem, 1.1rem + 0.8vw, 2.1rem);
    line-height: 1.12;
  }
  .detail-note b {
    font-weight: 400;
    color: var(--color-cocoa);
  }
  .detail-lamp,
  .detail-ray,
  .detail-leaders {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    pointer-events: none;
  }
  /* Along the engraving: the lines on the near facet run at about 25° from the horizontal. */
  .detail-lamp {
    --sweep: -20%;
    background: rgb(14 7 5 / 0.62);
    mask-image: linear-gradient(
      65deg,
      #000 calc(var(--sweep) - 34%),
      transparent calc(var(--sweep) - 12%),
      transparent calc(var(--sweep) - 1%),
      #000 calc(var(--sweep) + 5%)
    );
  }
  .detail-ray {
    --sweep: -20%;
    background: linear-gradient(
      65deg,
      transparent calc(var(--sweep) - 1px),
      rgb(232 160 106 / 0.9) var(--sweep),
      transparent calc(var(--sweep) + 1px)
    );
  }
  .detail-leader {
    fill: none;
    stroke: var(--color-copper);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
  }
  .detail-leader-dot {
    fill: var(--color-copper);
    stroke: var(--color-cream);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  /* Phones: a tall frame of the same photograph, centred on the emboss. */
  @media (max-width: 767px) {
    .geometry-detail-frame {
      aspect-ratio: 4 / 5;
    }
  }
  /* Wide: the whole bar runs from the left edge to the frame's right margin, and the copy and
     the closing line share the row beneath it. */
  @container (min-width: 60rem) {
    .geometry-layout {
      --bleed: calc(var(--gutter) + max(0px, (100cqi - var(--content-width)) / 2));
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: end;
    }
    .geometry-mark,
    h2,
    .geometry-image,
    .geometry-annotations {
      grid-column: 1 / -1;
    }
    /* Rows are explicit so the annotations can share the photograph's row. */
    .geometry-mark {
      grid-row: 1;
    }
    h2 {
      grid-row: 2;
    }
    .geometry-image,
    .geometry-annotations {
      grid-row: 3;
    }
    .geometry-copy,
    .geometry-caption {
      grid-row: 5;
    }
    .geometry-copy {
      grid-column: 1;
    }
    .geometry-caption {
      grid-column: 2;
    }
    /* The detail answers the bar from the right edge of the screen; its notes sit beside it. */
    .geometry-detail {
      grid-column: 1 / -1;
      grid-row: 4;
      display: grid;
      grid-template-columns: minmax(14rem, 1fr) minmax(0, 2.4fr);
      align-items: end;
      gap: clamp(1.5rem, 3cqi, 3.5rem);
      margin-top: clamp(1rem, 3cqi, 3rem);
      margin-inline: 0 calc(-1 * var(--bleed));
    }
    .geometry-detail-frame {
      grid-column: 2;
      grid-row: 1;
      justify-self: end;
      width: min(100%, (100svh - 6rem) * 1672 / 941, 1672px);
    }
    .geometry-detail-caption {
      grid-column: 1;
      grid-row: 1;
      align-self: end;
      gap: 0.9rem;
      padding: 0 0 0.4rem;
    }
    /* The bar reaches the screen's left edge even past the content width, and stays within one
       screen's height and its own source width, so it is seen whole and never upscaled. */
    .geometry-image,
    .geometry-annotations {
      justify-self: start;
      width: min(100% + var(--bleed), (100svh - 6rem) * 1672 / 941, 1672px);
      margin-inline: calc(-1 * var(--bleed)) 0;
    }
    .geometry-copy {
      padding-bottom: 0.4rem;
    }
    /* Shown only inside the signature sequence (wide, tall screens with motion). The box is the
       photograph's own box, so the leader's dot lands on the emboss at every size. */
    /* V2.10: in the held sequence the detail is the same box as the bar, so the camera can move
       from one photograph into the other; its notes take the place of the chapter's copy. */
    :global(.campaign[data-cut='on']) .geometry-detail {
      display: contents;
    }
    :global(.campaign[data-cut='on']) .geometry-detail-frame {
      grid-column: 1 / -1;
      grid-row: 3;
      justify-self: start;
      position: relative;
      z-index: 2;
      width: min(100% + var(--bleed), (100svh - 6rem) * 1672 / 941, 1672px);
      margin-inline: calc(-1 * var(--bleed)) 0;
      background: transparent;
      visibility: hidden;
      pointer-events: none;
    }
    /* V2.12: over the full-screen macro, each note stands at the foot of its own leader
       (--lines-x and --emboss-x are the leaders' feet on screen, written by the runtime as the
       detail fills the screen), just past the line, so no leader ever crosses a word. */
    :global(.campaign[data-cut='on']) .geometry-detail-caption {
      --gap: 2.5rem;
      position: absolute;
      inset: auto 0 clamp(2rem, 7vh, 4.5rem) var(--lines-x, var(--gutter));
      z-index: 2;
      grid-template-columns:
        minmax(0, calc(var(--emboss-x, 60vw) - var(--lines-x, 0px) - var(--gap)))
        minmax(0, 22ch);
      column-gap: var(--gap);
      align-items: end;
      padding: 0 var(--gutter) 0 1rem;
      opacity: 0;
    }
    :global(.campaign[data-cut='on']) .detail-kicker {
      grid-column: 1;
      grid-row: 1;
    }
    :global(.campaign[data-cut='on']) .geometry-detail-caption .detail-note {
      grid-row: 2;
      max-width: 22ch;
    }
    :global(.campaign[data-cut='on']) .geometry-detail-caption .detail-note-emboss {
      grid-column: 2;
    }
    :global(.campaign[data-cut='on']) .geometry-detail-caption .detail-note {
      color: var(--color-cream);
    }
    :global(.campaign[data-cut='on']) .geometry-detail-caption :is(.detail-kicker, b) {
      color: var(--color-copper);
    }
    :global(.campaign[data-cut='on']) .geometry-annotations {
      display: block;
      position: relative;
      z-index: 2;
      aspect-ratio: 1672 / 941;
      pointer-events: none;
    }
  }
  .geometry-leader {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .geometry-leader-line {
    fill: none;
    stroke: var(--color-copper);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
  }
  .geometry-leader-dot {
    fill: var(--color-copper);
    opacity: 0;
    transform-box: fill-box;
    transform-origin: center;
  }
  /* Cream on the dark room (about 13:1); copper rules beside them. */
  .geometry-annotation {
    position: absolute;
    color: var(--color-cream);
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 2.7cqi, 3.75rem);
    line-height: 0.95;
    letter-spacing: -0.01em;
    opacity: 0;
  }
  .geometry-annotation::before {
    content: '';
    display: block;
    width: 2.2em;
    height: 1px;
    margin-bottom: 0.45em;
    background: var(--color-copper);
  }
  .geometry-annotation-panels {
    top: 30%;
    left: calc(var(--bleed) + 1rem);
  }
  .geometry-annotation-emboss {
    top: 26%;
    left: 82.5%;
  }
</style>
