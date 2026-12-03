<script lang="ts">
  import ProductImage from '../ProductImage.svelte';

  // KAI V2.10 The art of contrast (KAI-IMG-10). The Tasting Ritual names what is inside the
  // bar; this chapter is about how the three differ. Imagined sensory language, not claims.
  // V2.11: one photograph everywhere. Phones no longer repeat it in three crops: a single
  // frame pans across the scene with the scroll, and a copper ruler beneath names the focus.
  const elements = [
    {
      word: 'Dark',
      pair: 'Firm and still',
      line: 'The shell holds its shape until the moment it breaks.',
    },
    {
      word: 'Golden',
      pair: 'Slow and warm',
      line: 'The caramel lets go, and keeps on going.',
    },
    {
      word: 'Roasted',
      pair: 'Crisp and grounded',
      line: 'The almonds answer the softness back.',
    },
  ] as const;
  // Phones see the scene at 4:3, a third wider than the screen, so they pan across it.
  const sizes = '(max-width: 767px) 134vw, 100vw';
</script>

<!-- The art of contrast. One photograph, three opposites: on wide screens with motion the
     camera tracks through the scene (chocolate, caramel, almonds) in one move and returns to
     the whole; on phones one frame pans across it as it passes. -->
<section id="contrast" class="contrast" aria-labelledby="contrast-title">
  <div class="contrast-stage">
    <figure class="contrast-shot">
      <div class="contrast-camera">
        <ProductImage image="elements" {sizes} />
      </div>
      <!-- Motion only: a soft key light that follows the camera. Transparent at rest. -->
      <span class="contrast-lamp" aria-hidden="true"></span>
    </figure>
    <!-- Phones: a copper ruler under the frame; its mark follows the pan. Decorative. -->
    <div class="contrast-ruler" aria-hidden="true">
      <span class="ruler-mark"></span>
      {#each elements as element (element.word)}<span>{element.word}</span>{/each}
    </div>
    <div class="contrast-head frame">
      <span class="chapter-mark contrast-mark"><span>The art of contrast</span></span>
      <h2 id="contrast-title">
        <span class="ct-line">Three elements.</span>
        <span class="ct-line ct-one">One experience.</span>
      </h2>
      <p class="contrast-intro">
        A study in opposites: the firm and the fluid, the smooth and the crisp.
      </p>
    </div>
    <ol class="contrast-elements frame">
      {#each elements as element, index (element.word)}
        <li class="contrast-element">
          <span class="element-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <h3 class="element-word">{element.word}</h3>
          <p class="element-line"><b>{element.pair}.</b> {element.line}</p>
        </li>
      {/each}
    </ol>
    <p class="contrast-harmony frame">
      <span class="harmony-words" aria-hidden="true"
        >{#each elements as element (element.word)}<span>{element.word}</span>{/each}</span
      >
      <span class="harmony-line">Firm against fluid. Smooth against crisp.</span>
      <span class="harmony-close">Together, in one bite.</span>
    </p>
  </div>
</section>

<style>
  /* Espresso with a low copper warmth: the same night as the break, one step towards Liquid. */
  .contrast {
    position: relative;
    container-type: inline-size;
    overflow-x: clip;
    background:
      radial-gradient(70% 45% at 20% 0%, rgb(97 54 33 / 0.38), transparent 70%),
      var(--color-espresso);
    color: var(--color-cream);
  }
  .contrast-stage {
    display: flex;
    flex-direction: column;
    padding-block: var(--chapter-space) clamp(3.5rem, 8vw, 8rem);
  }
  .contrast-head {
    order: 1;
    display: grid;
    gap: clamp(1rem, 2.5vw, 2rem);
  }
  .contrast-mark {
    margin-bottom: -0.5rem;
  }
  /* Phase 4B: held on wide screens, the mark stands on the photograph's own copper glow, where
     copper letters measured about 2.4:1. There it takes the headline's cream and its soft dark
     halo (light only taken away), as the headline above it does. */
  :global(.campaign[data-contrast='hold']) .contrast-mark {
    color: var(--color-cream);
    text-shadow:
      0 0 0.15em rgb(10 5 3 / 0.8),
      0 0 0.4em rgb(10 5 3 / 0.9),
      0 0 1.1em rgb(10 5 3 / 0.85);
  }
  h2 {
    font-size: clamp(3rem, 1.4rem + 6.6vw, 10rem);
    line-height: 0.92;
    text-wrap: initial;
  }
  .ct-line {
    display: block;
  }
  .ct-one {
    padding-inline-start: 1.1em;
    color: var(--color-copper);
  }
  .contrast-intro {
    max-width: 32ch;
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 1.1rem + 1vw, 2.3rem);
    line-height: 1.12;
    color: rgb(245 230 211 / 0.92);
  }
  .contrast-shot {
    order: 3;
    position: relative;
    aspect-ratio: 1672 / 941;
    max-height: 100svh;
    margin-top: clamp(2rem, 5vw, 4rem);
    overflow: clip;
  }
  .contrast-camera {
    position: absolute;
    inset: 0;
  }
  .contrast-camera :global(img) {
    object-fit: cover;
  }
  .contrast-lamp {
    --lx: 50%;
    --ly: 50%;
    --lr: 0vmax;
    position: absolute;
    inset: 0;
    /* A soft key light, not a spotlight: the far side of the scene keeps most of its light
       (at the lamp's strongest, about 40% darker), with a wide feather. */
    background: rgb(10 5 3 / 0.7);
    mask-image: radial-gradient(
      ellipse 118% 100% at var(--lx) var(--ly),
      transparent 0 var(--lr),
      #000 calc(var(--lr) + 30vmax)
    );
    opacity: 0;
    pointer-events: none;
  }
  .contrast-elements {
    order: 2;
    display: grid;
    gap: clamp(2.5rem, 7vw, 4rem);
    margin-block: clamp(2.5rem, 6vw, 4rem) 0;
    list-style: none;
  }
  .contrast-element {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: baseline;
    gap: 0.35rem 1rem;
  }
  .element-index {
    color: var(--color-copper);
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 1.2rem + 0.8vw, 2.2rem);
    line-height: 1;
  }
  h3 {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(3rem, 1.6rem + 5vw, 7.5rem);
    font-weight: 400;
    line-height: 0.92;
    letter-spacing: -0.03em;
  }
  .element-line {
    grid-column: 2;
    max-width: 30ch;
    color: rgb(245 230 211 / 0.9);
  }
  .element-line b {
    display: block;
    color: var(--color-copper);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  .contrast-harmony {
    order: 4;
    display: grid;
    justify-items: center;
    gap: 0.4rem;
    margin-top: clamp(1.75rem, 4vw, 3rem);
    text-align: center;
    font-family: var(--font-display);
    font-size: clamp(1.7rem, 1.2rem + 1.6vw, 3.2rem);
    line-height: 1.05;
  }
  .harmony-words {
    display: none;
  }
  .harmony-close {
    color: var(--color-copper);
  }

  .contrast-ruler {
    display: none;
  }
  /* Phones: one 4:3 frame of the whole scene, a third wider than the screen. At rest it is
     centred (all three elements in view); with motion it pans from the shell to the almonds
     as it passes, and the ruler's mark follows. The three descriptions follow as one list. */
  @media (max-width: 767px) {
    .contrast-shot {
      order: 2;
      aspect-ratio: 4 / 3;
      margin-top: clamp(1.75rem, 6vw, 2.5rem);
    }
    .contrast-camera {
      inset: 0 auto 0 0;
      width: auto;
      height: 100%;
      aspect-ratio: 1672 / 941;
      translate: -12.5% 0;
    }
    .contrast-ruler {
      --mark: 50%;
      order: 2;
      position: relative;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      margin: 0.9rem var(--gutter) 0;
      padding-top: 0.75rem;
      border-top: 1px solid rgb(198 124 72 / 0.55);
      color: rgb(245 230 211 / 0.78);
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
    .contrast-ruler > span:nth-child(3) {
      text-align: center;
    }
    .contrast-ruler > span:nth-child(4) {
      text-align: end;
    }
    .ruler-mark {
      position: absolute;
      top: -4px;
      left: var(--mark);
      width: 7px;
      height: 7px;
      translate: -50% 0;
      border-radius: 50%;
      background: var(--color-copper);
      box-shadow: 0 0 0 3px var(--color-espresso);
    }
    .contrast-elements {
      order: 3;
      gap: 1.75rem;
      margin-top: 1.75rem;
    }
    .contrast-element {
      padding-top: 1.25rem;
      border-top: 1px solid rgb(198 124 72 / 0.35);
    }
    h3 {
      font-size: clamp(2.6rem, 1.6rem + 5vw, 3.6rem);
    }
  }
  @media (min-width: 768px) {
    .contrast-shot {
      order: 2;
      margin-top: clamp(2.5rem, 5vw, 4.5rem);
    }
    /* Below the whole scene, the three are set in columns under the elements they name. */
    .contrast-elements {
      order: 3;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: clamp(1.5rem, 3vw, 3.5rem);
      margin-top: clamp(1.75rem, 3vw, 3rem);
    }
    .contrast-element {
      grid-template-columns: minmax(0, 1fr);
      align-content: start;
    }
    .element-line {
      grid-column: 1;
    }
    .contrast-element:nth-child(2) {
      text-align: center;
      justify-items: center;
    }
    .contrast-element:nth-child(3) {
      text-align: end;
      justify-items: end;
    }
  }

  /* Wide screens with motion (the runtime sets data-contrast): the scene holds on screen
     (CSS sticky) through a runway in which the camera visits each element and returns to the
     whole. Every moment of the runway changes the frame; nothing here is interactive. */
  :global(.campaign[data-contrast='hold']) .contrast {
    --contrast-runway: 100vh;
    height: calc(100vh + var(--contrast-runway));
  }
  :global(.campaign[data-contrast='hold']) .contrast-stage {
    position: sticky;
    top: 0;
    height: 100vh;
    padding: 0;
    overflow: clip;
  }
  :global(.campaign[data-contrast='hold']) .contrast-shot {
    position: absolute;
    inset: 0;
    max-height: none;
    margin: 0;
    aspect-ratio: auto;
  }
  /* The camera is the photograph's own cover box, so a point of the photograph is a point of
     the camera at every screen size. */
  :global(.campaign[data-contrast='hold']) .contrast-camera {
    inset: auto;
    top: 50%;
    left: 50%;
    width: max(100vw, 100vh * 1672 / 941);
    aspect-ratio: 1672 / 941;
    translate: -50% -50%;
  }
  :global(.campaign[data-contrast='hold']) .contrast-head {
    position: absolute;
    inset: 0 0 auto;
    padding-top: clamp(1.75rem, 5vh, 4rem);
  }
  :global(.campaign[data-contrast='hold']) .contrast-head h2 {
    font-size: min(clamp(3rem, 1.4rem + 6.6vw, 10rem), 11vh);
  }
  :global(.campaign[data-contrast='hold']) .contrast-intro {
    font-size: min(clamp(1.45rem, 1.1rem + 1vw, 2.3rem), 3.4vh);
  }
  /* A floor of shadow under the scene for the words set over the stone. */
  :global(.campaign[data-contrast='hold']) .contrast-shot::after {
    content: '';
    position: absolute;
    inset: auto 0 0;
    height: 34%;
    background: linear-gradient(to top, rgb(10 5 3 / 0.78), transparent);
    pointer-events: none;
  }
  :global(.campaign[data-contrast='hold']) .contrast-elements {
    position: absolute;
    inset: 0;
    display: block;
    margin: 0;
    pointer-events: none;
  }
  :global(.campaign[data-contrast='hold']) .contrast-element {
    position: absolute;
    bottom: clamp(2.5rem, 9vh, 6rem);
    width: min(34rem, 40vw);
    grid-template-columns: auto minmax(0, 1fr);
    text-align: start;
    justify-items: start;
    opacity: 0;
  }
  /* Each element's words are set on the side of the screen away from it. */
  :global(.campaign[data-contrast='hold']) .contrast-element:nth-child(1) {
    right: var(--gutter);
  }
  :global(.campaign[data-contrast='hold']) .contrast-element:nth-child(n + 2) {
    left: var(--gutter);
  }
  :global(.campaign[data-contrast='hold']) .element-line {
    grid-column: 2;
  }
  :global(.campaign[data-contrast='hold']) h3 {
    font-size: min(clamp(3.5rem, 1rem + 6vw, 9rem), 15vh);
    text-shadow: 0 0.04em 0.5em rgb(10 5 3 / 0.6);
  }
  :global(.campaign[data-contrast='hold']) .contrast-harmony {
    position: absolute;
    inset: auto 0 clamp(1.25rem, 4vh, 3rem);
    margin: 0;
    opacity: 0;
    text-shadow: 0 0.05em 0.6em rgb(10 5 3 / 0.7);
  }
  /* The three words return as one row, each under the element it names. */
  :global(.campaign[data-contrast='hold']) .harmony-words {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    width: 100%;
    margin-bottom: clamp(0.5rem, 2vh, 1.25rem);
    font-size: min(clamp(2.6rem, 1rem + 4vw, 6rem), 9vh);
    line-height: 0.95;
    letter-spacing: -0.03em;
  }
  :global(.campaign[data-contrast='hold']) .harmony-words > :global(span:first-child) {
    justify-self: start;
  }
  :global(.campaign[data-contrast='hold']) .harmony-words > :global(span:last-child) {
    justify-self: end;
  }
</style>
