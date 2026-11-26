<script lang="ts">
  import ProductImage from '../ProductImage.svelte';

  const sizes = '(max-width: 1023px) 100vw, 96vw';
</script>

<!-- 00:24 — Geometry. The quiet, cream editorial spread: the whole bar, large, then one line of
     copy answered by the closing line that hands over to the break. -->
<section id="geometry" class="geometry chapter" aria-labelledby="geometry-title">
  <div class="geometry-layout frame">
    <span class="chapter-mark geometry-mark"
      ><b data-timecode="24" aria-hidden="true">00:24</b><span>Geometry</span></span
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
  .geometry-lamp {
    background: rgb(14 7 5 / 0.7);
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
  /* Wide: the whole bar runs from the left edge to the frame's right margin, and the copy and
     the closing line share the row beneath it. */
  @container (min-width: 60rem) {
    .geometry-layout {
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
      grid-row: 4;
    }
    /* The bar reaches the screen's left edge even past the content width, and stays within one
       screen's height and its own source width, so it is seen whole and never upscaled. */
    .geometry-image,
    .geometry-annotations {
      --bleed: calc(var(--gutter) + max(0px, (100cqi - var(--content-width)) / 2));
      justify-self: start;
      width: min(100% + var(--bleed), (100svh - 6rem) * 1672 / 941, 1672px);
      margin-inline: calc(-1 * var(--bleed)) 0;
    }
    .geometry-copy {
      padding-bottom: 0.4rem;
    }
    /* Shown only inside the signature sequence (wide, tall screens with motion). The box is the
       photograph's own box, so the leader's dot lands on the emboss at every size. */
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
