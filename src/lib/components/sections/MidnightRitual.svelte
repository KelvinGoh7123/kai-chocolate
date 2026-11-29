<script lang="ts">
  import PeakLine from '../PeakLine.svelte';
  import ProductImage from '../ProductImage.svelte';

  // Three imagined occasions for the fictional campaign: suggestions, not product claims.
  const occasions = [
    {
      numeral: 'I',
      title: 'After dinner',
      line: 'A sweet conclusion to the evening, once the plates are cleared and the conversation slows.',
    },
    {
      numeral: 'II',
      title: 'A quiet interval',
      line: 'A small moment to yourself. One piece, no hurry, nothing else asking for your attention.',
    },
    {
      numeral: 'III',
      title: 'Made for sharing',
      // The wrapper's own line, printed beneath its copper peaks.
      line: 'Break it along the facets and pass it across the table. Richer moments, better together.',
    },
  ];
  // Phones: a tall frame of the table, the plate and the hand; wide: a column beside the type.
  const photoSizes = '(max-width: 767px) 200vw, 60vw';
</script>

<!-- Intertitle between Liquid and the closing shot: the product leaves the studio and enters
     an evening. V2.10: the evening is photographed (KAI-IMG-09). On wide screens the table
     stays beside the three occasions and the camera finds each one on it; on phones the
     table opens above them. -->
<section id="ritual" class="ritual" aria-labelledby="ritual-title">
  <!-- Motion only (KAI V2.8): one lamp for three occasions. It finds each occasion in turn and
       changes with it, then the room falls dark into the closing shot. Hidden at rest. -->
  <div class="ritual-light" aria-hidden="true">
    <span class="lamp-rig"
      ><span class="lamp lamp-warm"></span><span class="lamp lamp-soft"></span></span
    >
  </div>
  <span class="ritual-night" aria-hidden="true"></span>
  <div class="ritual-head frame">
    <span class="chapter-mark interlude-mark"><span>The Midnight Ritual</span></span>
    <h2 id="ritual-title">
      <span class="rt-line">Make the moment</span> <span class="rt-line rt-own">your own.</span>
    </h2>
    <p class="ritual-intro">
      Midnight Caramel is imagined for the small pauses in an ordinary day. There is no right way to
      enjoy it, only the moment you choose.
    </p>
  </div>
  <div class="ritual-horizon"><PeakLine at={0.6} height={96} /></div>
  <div class="ritual-scene frame">
    <figure class="ritual-photo">
      <div class="ritual-camera"><ProductImage image="ritual" sizes={photoSizes} /></div>
    </figure>
    <ol class="occasions">
      {#each occasions as occasion, index (occasion.title)}
        <li class="occasion" class:occasion-end={index % 2 === 1}>
          <span class="occasion-rule" aria-hidden="true"></span>
          <span class="occasion-numeral" aria-hidden="true">{occasion.numeral}</span>
          <h3 class="occasion-title"><span>{occasion.title}</span></h3>
          <p class="occasion-line">{occasion.line}</p>
        </li>
      {/each}
    </ol>
  </div>
</section>

<style>
  /* Cocoa, the warmest ground of the palette: the one chapter set in an evening, not a studio.
     Copper is kept for lines; type is cream (8:1 on cocoa). */
  .ritual {
    --peak-color: rgb(198 124 72 / 0.85);
    position: relative;
    container-type: inline-size;
    overflow-x: clip;
    padding-block: var(--chapter-space) clamp(3rem, 6vw, 6rem);
    /* V2.15: the shade of the room starts below the top edge, so the cocoa the Liquid wave
       fades into continues without a line where the two chapters meet. */
    background:
      linear-gradient(var(--color-cocoa), transparent clamp(7rem, 16vw, 14rem)),
      radial-gradient(70% 50% at 80% 0%, rgb(22 10 7 / 0.35), transparent 70%),
      radial-gradient(60% 45% at 12% 100%, rgb(22 10 7 / 0.4), transparent 70%), var(--color-cocoa);
    color: var(--color-cream);
  }
  /* The lamp and the falling night sit beneath the type; nothing here is ever a target. */
  .ritual-light,
  .ritual-night {
    position: absolute;
    pointer-events: none;
    opacity: 0;
  }
  .ritual-light {
    inset: 0;
    overflow: clip;
  }
  .lamp-rig {
    position: absolute;
    top: 0;
    left: 0;
  }
  /* A warm pool, like a low lamp over a table, and a paler, quieter one for the private
     moment. Both are fixed gradients that motion only moves, scales and fades. */
  .lamp {
    position: absolute;
    left: calc(var(--lamp-size) / -2);
    top: calc(var(--lamp-size) / -2);
    width: var(--lamp-size);
    aspect-ratio: 1;
    border-radius: 50%;
  }
  .lamp-rig {
    --lamp-size: min(72vmax, 70rem);
  }
  .lamp-warm {
    background: radial-gradient(
      closest-side,
      rgb(240 168 104 / 0.3),
      rgb(198 124 72 / 0.12) 46%,
      transparent
    );
  }
  .lamp-soft {
    opacity: 0;
    background: radial-gradient(
      closest-side,
      rgb(245 230 211 / 0.13),
      rgb(245 230 211 / 0.04) 50%,
      transparent
    );
  }
  .ritual-night {
    inset: auto 0 0;
    height: 55%;
    /* V2.11: the night falls to the ember the closing shot opens on, not to black. */
    background: linear-gradient(to top, rgb(68 37 23) 14%, transparent);
  }
  .ritual-head,
  .ritual-horizon,
  .occasions {
    position: relative;
  }
  /* V2.10 the table. Phones: a tall frame on the plate and the hand, above the occasions. */
  .ritual-scene {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(2rem, 5vw, 4rem);
    margin-top: clamp(2rem, 5vw, 4rem);
  }
  .ritual-photo {
    position: relative;
    margin-inline: calc(-1 * var(--gutter));
    aspect-ratio: 4 / 5;
    max-height: 82svh;
    overflow: clip;
    background: var(--color-espresso);
  }
  .ritual-camera {
    position: absolute;
    inset: 0;
  }
  .ritual-camera :global(img) {
    object-fit: cover;
  }
  /* A warm edge where the photograph meets the cocoa room, so it sits in the evening. */
  .ritual-photo::after {
    content: '';
    position: absolute;
    inset: 0;
    box-shadow: inset 0 0 6rem 1rem rgb(22 10 7 / 0.55);
    pointer-events: none;
  }
  @media (max-width: 767px) {
    .ritual-camera :global(img) {
      object-position: 74% 55% !important;
    }
  }
  @media (min-width: 768px) {
    .ritual-photo {
      aspect-ratio: 1672 / 941;
    }
  }

  .ritual-head {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(1.25rem, 3vw, 2.5rem);
  }
  .interlude-mark {
    margin-bottom: calc(-1 * clamp(0.5rem, 1.5vw, 1.25rem));
    color: var(--color-cream);
  }
  .interlude-mark > span::before {
    background: var(--color-copper);
  }
  h2 {
    font-size: clamp(3.1rem, 1.4rem + 6.4vw, 9.5rem);
    line-height: 0.92;
    text-wrap: initial;
  }
  .rt-line {
    display: block;
  }
  .rt-own {
    padding-inline-start: 1.2em;
    color: #f0c8a0;
  }
  .ritual-intro {
    max-width: 36ch;
    color: rgb(245 230 211 / 0.9);
  }
  .ritual-horizon {
    --peak-height: clamp(4rem, 3rem + 4vw, 6.5rem);
    margin-top: clamp(2.5rem, 6vw, 5.5rem);
    pointer-events: none;
  }
  .occasions {
    margin-block: 0;
    padding-block: 0;
    list-style: none;
  }
  .occasion {
    position: relative;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: baseline;
    gap: 0.35rem 1rem;
    padding-block: clamp(1.5rem, 3.5vw, 3rem);
  }
  .occasion:first-child .occasion-rule {
    display: none;
  }
  .occasion-rule {
    position: absolute;
    inset: 0 0 auto 0;
    height: 1px;
    background: var(--peak-color);
    transform-origin: left;
  }
  .occasion-end .occasion-rule {
    transform-origin: right;
  }
  .occasion-numeral {
    min-width: 1.6em;
    color: #f0c8a0;
    font-family: var(--font-display);
    font-size: clamp(2rem, 1.2rem + 2.2vw, 4rem);
    line-height: 1;
  }
  h3 {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(2.9rem, 1rem + 8.4vw, 10.5rem);
    font-weight: 400;
    line-height: 0.95;
    letter-spacing: -0.03em;
    overflow-wrap: anywhere;
  }
  /* The moving atom: the title's words travel; the heading's box never moves. */
  h3 span {
    display: inline-block;
  }
  .occasion-line {
    grid-column: 2;
    max-width: 34ch;
    color: rgb(245 230 211 / 0.9);
  }
  /* Wide: the three occasions alternate sides like lines of a score, each answered by its
     sentence on the opposite side of the page. */
  @container (min-width: 60rem) {
    .ritual-head {
      grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
      align-items: end;
      column-gap: clamp(2rem, 5cqi, 6rem);
    }
    .interlude-mark {
      grid-column: 1 / -1;
    }
    .ritual-intro {
      grid-column: 2;
      padding-bottom: 0.5rem;
    }
    /* The table stays beside the type (CSS sticky, no added scroll); the three occasions
       pass it one at a time, each given most of a screen. */
    .ritual-scene {
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.25fr);
      align-items: start;
      column-gap: clamp(2rem, 5cqi, 6rem);
      /* The table runs to the screen's right edge. */
      margin-inline-end: calc(-1 * max(0px, (100cqi - var(--content-width)) / 2));
      padding-inline-end: 0;
    }
    .ritual-photo {
      grid-column: 2;
      grid-row: 1;
      position: sticky;
      top: 8svh;
      margin-inline: 0;
      aspect-ratio: auto;
      height: min(84svh, 52rem);
      max-height: none;
    }
    .occasions {
      grid-column: 1;
      grid-row: 1;
    }
    .occasion {
      grid-template-columns: auto minmax(0, 1fr);
      grid-template-areas: 'numeral title' '. line';
      align-content: center;
      column-gap: clamp(1rem, 2cqi, 2rem);
      min-height: 42svh;
    }
    /* V2.14: the last occasion leads straight on to the closing shot; the evening's dark
       tail is shorter, and the lost length pays for the Edition's credits. */
    .occasion:last-child {
      min-height: 30svh;
    }
    .occasion-numeral {
      grid-area: numeral;
    }
    h3 {
      grid-area: title;
      font-size: min(6.5rem, 5.4cqi);
    }
    .occasion-line {
      grid-area: line;
    }
  }
</style>
