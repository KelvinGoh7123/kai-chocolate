<script lang="ts">
  import PeakLine from '../PeakLine.svelte';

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
</script>

<!-- Intertitle between Liquid and the closing shot: the product leaves the studio and enters
     an evening. No photograph: three occasions set as type on a warm cocoa ground. -->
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
  <ol class="occasions frame">
    {#each occasions as occasion, index (occasion.title)}
      <li class="occasion" class:occasion-end={index % 2 === 1}>
        <span class="occasion-rule" aria-hidden="true"></span>
        <span class="occasion-numeral" aria-hidden="true">{occasion.numeral}</span>
        <h3 class="occasion-title"><span>{occasion.title}</span></h3>
        <p class="occasion-line">{occasion.line}</p>
      </li>
    {/each}
  </ol>
</section>

<style>
  /* Cocoa, the warmest ground of the palette: the one chapter set in an evening, not a studio.
     Copper is kept for lines; type is cream (8:1 on cocoa). */
  .ritual {
    --peak-color: rgb(198 124 72 / 0.85);
    position: relative;
    container-type: inline-size;
    overflow-x: clip;
    padding-block: var(--chapter-space) clamp(4rem, 9vw, 9rem);
    background:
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
    background: linear-gradient(to top, var(--color-espresso) 14%, transparent);
  }
  .ritual-head,
  .ritual-horizon,
  .occasions {
    position: relative;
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
    .occasion {
      grid-template-columns: auto minmax(0, 1fr) minmax(16rem, 30%);
      grid-template-areas: 'numeral title line';
      align-items: end;
      column-gap: clamp(1.25rem, 3cqi, 3rem);
    }
    .occasion-end {
      grid-template-columns: minmax(16rem, 30%) minmax(0, 1fr) auto;
      grid-template-areas: 'line title numeral';
    }
    .occasion-numeral {
      grid-area: numeral;
      align-self: start;
    }
    h3 {
      grid-area: title;
      font-size: min(10.5rem, 7.2cqi);
      white-space: nowrap;
    }
    .occasion-end h3 {
      text-align: end;
    }
    .occasion-line {
      grid-area: line;
      padding-bottom: 0.6rem;
    }
    .occasion-end .occasion-line {
      justify-self: start;
    }
  }
</style>
