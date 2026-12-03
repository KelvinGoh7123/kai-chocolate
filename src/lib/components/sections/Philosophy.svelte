<script lang="ts">
  import PeakLine from '../PeakLine.svelte';

  // The statement is set word by word so motion can assemble it; at rest it is one sentence.
  const title = [
    ['Some', 'moments'],
    ['are', 'worth', 'keeping.'],
  ];
  // The manifesto is read as one paragraph. Motion lights it word by word with the scroll; the
  // two words that carry the idea stay copper at rest.
  const manifesto =
    'KAI is built on contrast. Deep cocoa and golden caramel. A clean snap, then a slow ribbon. The dark of midnight, the warmth of copper. Midnight Caramel is imagined for a single moment, and asks only that you stay with it.';
  const keys = new Set(['contrast.', 'moment,']);
  const words = manifesto.split(' ');
</script>

<!-- Intertitle between Signature and Geometry: what KAI stands for, before the product is
     taken apart. It carries no chapter number: it is a title card between shots, not a shot. -->
<section id="philosophy" class="philosophy" aria-labelledby="philosophy-title">
  <div class="philosophy-stage frame">
    <span class="chapter-mark interlude-mark"><span>The KAI philosophy</span></span>
    <h2 id="philosophy-title" class="ph-title">
      {#each title as line, row (row)}
        <span class="ph-line ph-line-{row + 1}"
          >{#each line as word, index (index)}<span
              class="ph-word"
              class:ph-key={word === 'keeping.'}>{word}</span
            >{index < line.length - 1 ? ' ' : ''}{/each}</span
        >{row === 0 ? ' ' : ''}
      {/each}
    </h2>
    <p class="ph-manifesto">
      {#each words as word, index (index)}<span class="ph-lit" class:ph-em={keys.has(word)}
          >{word}</span
        >{index < words.length - 1 ? ' ' : ''}{/each}
    </p>
    <div class="ph-horizon"><PeakLine at={0.6} /></div>
  </div>
</section>

<style>
  .philosophy {
    position: relative;
    z-index: 1;
    container-type: inline-size;
    overflow-x: clip;
    background:
      radial-gradient(55% 60% at 22% 38%, rgb(97 54 33 / 0.3), transparent 72%),
      var(--color-espresso);
  }
  .philosophy-stage {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: center;
    gap: clamp(1.75rem, 4vw, 3.5rem);
    padding-block: var(--chapter-space);
    /* The cream threshold below the horizon ends exactly at the stage's foot. */
    overflow: clip;
  }
  .interlude-mark {
    margin-bottom: calc(-1 * clamp(0.5rem, 1.5vw, 1.5rem));
  }
  .ph-title {
    font-size: min(clamp(3.3rem, 1rem + 9vw, 11.5rem), 17svh + 2rem);
    line-height: 0.9;
    letter-spacing: -0.035em;
    text-wrap: initial;
  }
  .ph-line {
    display: block;
  }
  .ph-line-2 {
    padding-inline-start: 0.85em;
  }
  /* Atoms for the assembly; the line still wraps between them on the narrowest screens. */
  .ph-word {
    display: inline-block;
  }
  .ph-key {
    color: var(--color-copper);
  }
  .ph-manifesto {
    max-width: 31ch;
    font-family: var(--font-display);
    font-size: clamp(1.55rem, 1.05rem + 1.35vw, 2.7rem);
    line-height: 1.16;
    letter-spacing: -0.005em;
    text-wrap: pretty;
  }
  .ph-em {
    color: var(--color-copper);
  }
  .ph-horizon {
    --peak-height: clamp(4.5rem, 3rem + 5vw, 8rem);
    margin-inline: calc(-1 * var(--gutter));
    margin-top: clamp(-1rem, -1vw, 0rem);
    pointer-events: none;
    position: relative;
  }
  /* Phase 4A, the cream threshold: below the copper horizon the card's foot is already the
     Geometry chapter's cream, so the horizon is the edge of the daylight surface the bar is
     studied on and the peaks stand on it. At rest (phones, tablets, reduced motion, no
     JavaScript) it simply stands; in the held card the motion runtime raises it from the foot
     to the horizon (--dawn 0 to 1) as the reading ends. It runs edge to edge below the line,
     down to the stage's foot (where the stage clips it), however the card is centred. */
  .ph-horizon::after {
    content: '';
    position: absolute;
    top: 100%;
    left: calc(50% - 50vw);
    width: 100vw;
    height: 200vh;
    background: var(--color-cream);
    clip-path: inset(calc((1 - var(--dawn, 1)) * 100%) 0 0 0);
    /* Hit-testable where it is visible (nothing beneath it is interactive), so the docked
       sound control can tell it is over cream and take its dark tone. */
    pointer-events: auto;
  }
  @media (max-width: 700px) {
    .ph-line-2 {
      padding-inline-start: 0.5em;
    }
  }
  /* Wide: the statement spans the stage; the manifesto answers it from the right, over the
     copper horizon that closes the card. */
  @container (min-width: 60rem) {
    .philosophy-stage {
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
      column-gap: clamp(2rem, 5cqi, 6rem);
    }
    .interlude-mark,
    .ph-title,
    .ph-horizon {
      grid-column: 1 / -1;
    }
    .ph-manifesto {
      grid-column: 2;
    }
  }
</style>
