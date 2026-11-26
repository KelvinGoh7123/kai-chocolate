<script lang="ts">
  import { onMount } from 'svelte';
  import ProductImage from '../ProductImage.svelte';

  // Each photographed detail pairs with one approved, imagined sensory note.
  const sensoryNotes = [
    {
      detailName: 'Dark chocolate shell',
      name: 'Dark Cocoa',
      quality: 'Depth',
      description: 'Deep, rich character.',
      detail: 'Fine ridges catch the light on the shell.',
      x: 24,
      y: 43,
    },
    {
      detailName: 'Golden caramel filling',
      name: 'Caramel',
      quality: 'Softness',
      description: 'Golden sweetness.',
      detail: 'A golden ribbon stretches between the two pieces.',
      x: 56,
      y: 54,
    },
    {
      detailName: 'Roasted almond texture',
      name: 'Roasted Almond',
      quality: 'Texture',
      description: 'A satisfying crunch.',
      detail: 'A pale almond piece sits in the broken edge.',
      x: 77,
      y: 62,
    },
  ] as const;

  let enhanced = $state(false);
  let selectedIndex = $state<number | null>(null);
  let focusIndex = $state(0);
  let visited = $state([false, false, false]);
  const selected = $derived(selectedIndex === null ? null : sensoryNotes[selectedIndex]);
  const focusPoint = $derived(sensoryNotes[focusIndex]!);
  const complete = $derived(visited.every(Boolean));

  onMount(() => {
    enhanced = true;
  });

  function inspect(index: number) {
    selectedIndex = selectedIndex === index ? null : index;
    focusIndex = index;
    visited[index] = true;
  }

  const pad = (index: number) => String(index + 1).padStart(2, '0');
  // Full width on every screen: on desktop the photograph opens the chapter as a full-screen
  // stage before it settles into the plate, so it is never shown above its source size.
  const sizes = '100vw';
</script>

<!-- 00:36 — The break. A wide shot of the broken bar; a ring and a warm light find each
     photographed detail in the photograph itself, and the caption beneath names it. The
     controls sit beside, never over, the food. -->
<section id="break" class="perfect-break" aria-labelledby="break-title">
  <div class="break-layout frame">
    <div class="break-copy">
      <span class="chapter-mark break-mark"
        ><b data-timecode="36" aria-hidden="true">00:36</b><span>The tasting ritual</span></span
      >
      <h2 id="break-title">The perfect <span>break</span></h2>
      <p class="break-description">
        A delicate snap. A ribbon of golden caramel. The crunch of roasted almonds.
      </p>
    </div>
    <figure class="break-image shot">
      <div class="tasting-photo" class:active={selected !== null}>
        <ProductImage image="break" {sizes} />
        {#if enhanced}
          <div
            class="tasting-light"
            style:--spot-x={focusPoint.x + '%'}
            style:--spot-y={focusPoint.y + '%'}
            aria-hidden="true"
          ></div>
          {#each sensoryNotes as note, index (note.name)}
            <span
              class="tasting-mark"
              class:current={selectedIndex === index}
              style:--x={note.x + '%'}
              style:--y={note.y + '%'}
              aria-hidden="true"
            ></span>
          {/each}
          <div
            class="tasting-focus"
            class:active={selected !== null}
            style:--x={focusPoint.x + '%'}
            style:--y={focusPoint.y + '%'}
            aria-hidden="true"
          >
            <!-- The ring is re-cut on every selection so it focuses on arrival, like a lens. -->
            {#key selectedIndex}<span class="tasting-ring"></span>{/key}
            <span class="tasting-tag">{pad(focusIndex)}</span>
          </div>
        {/if}
      </div>
      <figcaption class="tasting-caption">
        <span class="tasting-folio" aria-hidden="true">
          {#if selected}{pad(selectedIndex!)}<small>/03</small>{:else}&#8212;{/if}
        </span>
        <!-- The element's one quality, set large as the ring arrives (also read in the list). -->
        <span class="tasting-quality" class:filled={selected !== null} aria-hidden="true">
          {#if selected}{#key selectedIndex}<span>{selected.quality}</span>{/key}{/if}
        </span>
        <span class="tasting-status" role="status">
          {#if selected}
            {#key selectedIndex}
              <strong class="tasting-name">{selected.detailName}</strong>
              <span class="visually-hidden">·</span>
              <span class="tasting-detail">{selected.detail}</span>
            {/key}
          {:else if enhanced}
            <!-- The prompt takes the same label-and-line shape as a selected detail, so the
                 reserved caption reads as one caption in every state. -->
            <strong class="tasting-name">Three details</strong>
            <span class="visually-hidden">·</span>
            <span class="tasting-detail">Select one to trace the break.</span>
          {:else}
            <span class="tasting-detail">Dark chocolate, golden caramel and roasted almonds.</span>
          {/if}
        </span>
      </figcaption>
    </figure>
    <div class="sensory-notes">
      <p class="sensory-statement">
        <span>Three elements.</span> <span>One experience.</span>
      </p>
      <div class="sensory-intro">
        <h3 id="sensory-title">Sensory notes</h3>
        <span>An imagined tasting profile.</span>
      </div>
      <ol class="sensory-list" aria-labelledby="sensory-title">
        {#each sensoryNotes as note, index (note.name)}
          <li
            class="sensory-note"
            class:current={selectedIndex === index}
            class:muted={selectedIndex !== null && selectedIndex !== index}
            class:visited={visited[index]}
          >
            <span class="note-index" aria-hidden="true">{pad(index)}</span>
            <span class="note-quality">{note.quality}</span>
            {#if enhanced}
              <button
                class="note-trigger"
                type="button"
                aria-pressed={selectedIndex === index}
                onclick={() => inspect(index)}>{note.detailName}</button
              >
            {:else}
              <span class="note-trigger">{note.detailName}</span>
            {/if}
            <dl>
              <dt>{note.name}</dt>
              <dd>{note.description}</dd>
            </dl>
          </li>
        {/each}
      </ol>
      <a class="tasting-finale" class:ready={complete} href="#reveal">
        See the complete bar <span aria-hidden="true">↘</span>
      </a>
    </div>
  </div>
</section>

<style>
  .perfect-break {
    container-type: inline-size;
    /* A low copper glow keeps the dark spread warm without competing with the photograph. */
    background:
      radial-gradient(60% 55% at 30% 62%, rgb(97 54 33 / 0.34), transparent 70%),
      var(--color-espresso);
  }
  .break-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(1.25rem, 3vw, 2.5rem);
    padding-block: clamp(3.5rem, 8vw, 8rem);
  }
  .break-copy {
    display: contents;
  }
  .break-mark {
    margin-bottom: -0.5rem;
  }
  h2 {
    font-size: clamp(3rem, 1.65rem + 6.7vw, 10rem);
    line-height: 0.92;
    text-wrap: initial;
  }
  h2 span {
    display: block;
    padding-inline-start: 12%;
    color: var(--color-copper);
  }
  .break-description {
    max-width: 24ch;
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 1.2rem + 1.1vw, 2.6rem);
    line-height: 1.1;
    text-wrap: pretty;
  }

  /* The photograph: full source frame, never covered by controls. */
  .break-image {
    margin-inline: calc(-1 * var(--gutter));
    min-width: 0;
  }
  .tasting-photo {
    position: relative;
    aspect-ratio: 1672 / 941;
    isolation: isolate;
    overflow: clip;
  }
  .tasting-light {
    position: absolute;
    inset: 0;
    /* A warm multiply vignette: it lowers the surroundings a little while keeping their
       chocolate and caramel highlights, instead of greying the whole plate. */
    background: radial-gradient(
      circle at var(--spot-x) var(--spot-y),
      transparent 0 14%,
      rgb(120 78 56 / 0.32) 38%,
      rgb(96 60 42 / 0.5) 100%
    );
    mix-blend-mode: multiply;
    opacity: 0;
    pointer-events: none;
    transition:
      --spot-x 620ms cubic-bezier(0.22, 0.8, 0.2, 1),
      --spot-y 620ms cubic-bezier(0.22, 0.8, 0.2, 1),
      opacity 480ms ease-out;
  }
  .tasting-photo.active .tasting-light {
    opacity: 1;
  }
  .tasting-mark {
    position: absolute;
    inset-inline-start: var(--x);
    inset-block-start: var(--y);
    width: 9px;
    height: 9px;
    transform: translate(-50%, -50%);
    border: 1px solid var(--color-cream);
    border-radius: 50%;
    background: var(--color-copper);
    box-shadow: 0 0 0 3px rgb(22 10 7 / 0.45);
    pointer-events: none;
    transition: opacity 300ms ease-out;
  }
  .tasting-mark.current {
    opacity: 0;
  }
  /* While one detail is traced, the other marks step back so the ring owns the plate. */
  .tasting-photo.active .tasting-mark:not(.current) {
    opacity: 0.45;
  }
  .tasting-focus {
    position: absolute;
    inset: 0;
    transform: translate(var(--x), var(--y));
    opacity: 0;
    pointer-events: none;
    transition:
      transform 620ms cubic-bezier(0.22, 0.8, 0.2, 1),
      opacity 200ms ease-out;
  }
  .tasting-focus.active {
    opacity: 1;
  }
  .tasting-ring,
  .tasting-focus::after {
    content: '';
    position: absolute;
    inset: 0 auto auto 0;
    translate: -50% -50%;
    border-radius: 50%;
  }
  .tasting-ring {
    width: clamp(2.75rem, 5.5cqi, 4.5rem);
    height: clamp(2.75rem, 5.5cqi, 4.5rem);
    border: 1px solid var(--color-copper);
    box-shadow:
      0 0 0 1px rgb(22 10 7 / 0.5),
      inset 0 0 0 1px rgb(22 10 7 / 0.35);
  }
  /* On arrival the ring pulls focus: it closes from wide and soft onto the detail. */
  .tasting-focus.active .tasting-ring {
    animation: ring-focus 560ms cubic-bezier(0.16, 1, 0.3, 1) 140ms both;
  }
  @keyframes ring-focus {
    from {
      scale: 1.7;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
  .tasting-focus::after {
    width: 5px;
    height: 5px;
    background: var(--color-cream);
  }
  .tasting-tag {
    position: absolute;
    inset: 0 auto auto 0;
    transform: translate(calc(clamp(1.375rem, 2.75cqi, 2.25rem) + 0.35rem), -150%);
    padding: 0.1rem 0.4rem;
    background: var(--color-espresso);
    color: var(--color-copper);
    font-family: var(--font-display);
    font-size: 1rem;
    line-height: 1.2;
  }

  /* Selected-state typography beneath the plate. */
  .tasting-caption {
    display: flex;
    align-items: start;
    gap: clamp(1rem, 2.5vw, 2.25rem);
    min-block-size: 6.5rem;
    padding: 1.1rem var(--gutter) 0;
  }
  .tasting-folio {
    flex: 0 0 auto;
    min-width: 2.6ch;
    color: var(--color-copper);
    font-family: var(--font-display);
    font-size: clamp(2.25rem, 1.6rem + 1.6vw, 3.5rem);
    line-height: 0.9;
  }
  /* The element's quality, cut in from the left beside the folio as the ring arrives. */
  .tasting-quality {
    flex: 0 0 auto;
    color: var(--color-cream);
    font-family: var(--font-display);
    font-size: clamp(2.25rem, 1.6rem + 1.6vw, 3.5rem);
    line-height: 0.9;
    letter-spacing: -0.02em;
  }
  .tasting-quality:not(.filled) {
    display: none;
  }
  .tasting-quality span {
    display: inline-block;
    animation: caption-rule 520ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
  }
  .tasting-folio small {
    font-size: 0.42em;
    color: rgb(245 230 211 / 0.72);
    vertical-align: top;
  }
  .tasting-status {
    display: grid;
    overflow-wrap: anywhere;
    gap: 0.25rem;
    min-width: 0;
    min-block-size: 2lh;
  }
  .tasting-name {
    color: var(--color-copper);
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  .tasting-detail {
    font-family: var(--font-display);
    font-size: clamp(1.35rem, 1.1rem + 0.6vw, 1.85rem);
    line-height: 1.15;
  }
  .tasting-status .tasting-detail:not(:only-child) {
    animation: caption-in 520ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
  }
  /* The detail's name is ruled in from the left, as the ring arrives on the photograph. */
  .tasting-name {
    animation: caption-rule 460ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
  }
  @keyframes caption-rule {
    from {
      clip-path: inset(-20% 100% -20% 0%);
    }
    to {
      clip-path: inset(-20% 0% -20% 0%);
    }
  }
  .tasting-status .tasting-detail:not(:only-child) {
    animation-delay: 60ms;
  }
  @keyframes caption-in {
    from {
      opacity: 0.35;
      transform: translateY(0.45rem);
    }
  }

  /* The index of details: the selection controls live beside, never over, the food. */
  .sensory-notes {
    display: flex;
    overflow-wrap: anywhere;
    flex-direction: column;
    min-width: 0;
  }
  /* The three elements, named as one idea before they are taken one by one. */
  .sensory-statement {
    margin-bottom: clamp(1rem, 2vw, 1.5rem);
    font-family: var(--font-display);
    font-size: clamp(1.9rem, 1.4rem + 1.3vw, 2.9rem);
    line-height: 1;
    letter-spacing: -0.015em;
    text-wrap: balance;
  }
  .sensory-statement span {
    display: inline-block;
  }
  .sensory-statement span + span {
    color: var(--color-copper);
  }
  .sensory-intro {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.25rem 1rem;
    padding-bottom: 0.9rem;
    font-size: 1rem;
  }
  .sensory-intro span {
    color: rgb(245 230 211 / 0.78);
  }
  h3 {
    margin: 0;
    font-size: inherit;
    font-weight: 600;
  }
  .sensory-list {
    margin: 0;
    padding: 0;
    list-style: none;
    border-bottom: 1px solid rgb(198 124 72 / 0.35);
  }
  .sensory-note {
    position: relative;
    display: grid;
    grid-template-columns: 2.75rem minmax(0, 1fr);
    column-gap: 0.75rem;
    padding-block: 0.7rem 0.95rem;
    border-top: 1px solid rgb(198 124 72 / 0.35);
  }
  /* Dim the children, not the list item: GSAP owns the item's entrance opacity. */
  .sensory-note > * {
    transition: opacity 360ms ease-out;
  }
  .sensory-note::after {
    content: '';
    position: absolute;
    inset: -1px 0 auto 0;
    height: 1px;
    background: var(--color-copper);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 560ms cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  .sensory-note.current::after {
    transform: scaleX(1);
  }
  .sensory-note.muted > * {
    opacity: 0.66;
  }
  /* Each element's one quality: Depth, Softness, Texture. */
  .note-quality {
    grid-column: 2;
    padding-top: 0.15rem;
    color: var(--color-copper);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    line-height: 1.4;
    text-transform: uppercase;
    transition: color 360ms ease-out;
  }
  .sensory-note.current .note-quality {
    color: var(--color-cream);
  }
  .note-index {
    grid-row: 1 / span 3;
    padding-top: 0.55rem;
    color: var(--color-copper);
    font-family: var(--font-display);
    font-size: 1.35rem;
    line-height: 1;
  }
  .note-index::after {
    content: '';
    display: block;
    width: 7px;
    height: 7px;
    margin-top: 0.6rem;
    border: 1px solid var(--color-copper);
    border-radius: 50%;
    transition: background-color 300ms ease-out;
  }
  .sensory-note.visited .note-index::after {
    background: var(--color-copper);
  }
  .note-trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    width: 100%;
    min-height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--color-cream);
    font: inherit;
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 1.2rem + 0.8vw, 2.15rem);
    line-height: 1.1;
    text-align: start;
    overflow-wrap: anywhere;
  }
  button.note-trigger {
    cursor: pointer;
    transition: transform 160ms ease-out;
  }
  /* Immediate press feedback for touch and pointer; the selection itself is never delayed. */
  button.note-trigger:active {
    transform: translateX(0.25rem);
  }
  button.note-trigger::after {
    content: '+';
    flex: 0 0 auto;
    color: var(--color-copper);
    font-family: var(--font-body);
    font-size: 1.25rem;
    transition: transform 360ms cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  button.note-trigger[aria-pressed='true']::after {
    transform: rotate(45deg);
  }
  button.note-trigger:hover {
    color: #fff3e4;
  }
  .note-trigger:focus-visible {
    outline-offset: 3px;
  }
  dl {
    display: flex;
    min-width: 0;
    flex-wrap: wrap;
    gap: 0 0.6rem;
    margin: 0.1rem 0 0;
    font-size: 1rem;
  }
  dt {
    color: var(--color-copper);
    font-weight: 600;
  }
  dd {
    margin: 0;
    color: rgb(245 230 211 / 0.84);
  }
  .tasting-finale {
    display: inline-flex;
    align-self: start;
    align-items: center;
    gap: 0.6rem;
    min-height: 44px;
    margin-top: 1.25rem;
    font-size: 1rem;
    text-decoration-color: rgb(198 124 72 / 0.6);
    text-underline-offset: 0.3em;
    transition: color 300ms ease-out;
  }
  .tasting-finale span {
    color: var(--color-copper);
    transition: transform 360ms cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  .tasting-finale.ready {
    color: var(--color-copper);
  }
  .tasting-finale.ready span,
  .tasting-finale:hover span {
    transform: translate(0.2rem, 0.2rem);
  }

  @container (max-width: 40rem) {
    /* On narrow screens the caption reads as the photograph's figure caption, one step below
       the detail names, and a copper rule opens the index of notes beneath it. */
    /* The folio and the quality share a line; the detail's name and line read beneath. */
    .tasting-caption {
      flex-wrap: wrap;
      gap: 0.5rem 0.85rem;
      min-block-size: 7.5rem;
      padding-top: 0.85rem;
    }
    .tasting-quality.filled + .tasting-status {
      flex-basis: 100%;
    }
    .tasting-folio,
    .tasting-quality {
      font-size: 1.85rem;
    }
    .tasting-name {
      letter-spacing: 0.1em;
    }
    .tasting-detail {
      font-size: 1.2rem;
      line-height: 1.3;
      color: rgb(245 230 211 / 0.88);
    }
    .sensory-notes {
      margin-top: 0.75rem;
      padding-top: 1.1rem;
      border-top: 1px solid var(--color-copper);
    }
    .tasting-tag {
      display: none;
    }
    .note-trigger {
      min-height: 3rem;
    }
  }
  /* The narrowest phones wrap the longest detail name, so reserve room for it up front. */
  @container (max-width: 24rem) {
    .tasting-caption {
      min-block-size: 8.6rem;
    }
  }
  @container (min-width: 64rem) {
    .break-layout {
      grid-template-columns: minmax(0, 2.2fr) minmax(18rem, 1fr);
      column-gap: clamp(2.5rem, 4.5cqi, 5rem);
      row-gap: clamp(2rem, 3.5cqi, 3.5rem);
      align-items: end;
    }
    .break-mark,
    h2 {
      grid-column: 1;
    }
    .break-mark {
      grid-row: 1;
      align-self: start;
    }
    h2 {
      grid-row: 2;
    }
    h2 span {
      display: inline-block;
      padding-inline-start: 0;
    }
    .break-description {
      grid-column: 2;
      grid-row: 1 / span 2;
      padding-bottom: 0.4rem;
    }
    .break-image {
      grid-column: 1;
      grid-row: 3;
      align-self: start;
      margin-inline-end: 0;
    }
    .tasting-caption {
      padding-inline-start: var(--gutter);
    }
    .sensory-notes {
      grid-column: 2;
      grid-row: 3;
      align-self: stretch;
      justify-content: center;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .tasting-light,
    .tasting-mark,
    .tasting-focus,
    .sensory-note > *,
    .note-quality,
    .sensory-note::after,
    .note-index::after,
    button.note-trigger,
    button.note-trigger::after,
    .tasting-finale,
    .tasting-finale span {
      transition: none;
    }
    .tasting-name,
    .tasting-quality span,
    .tasting-status .tasting-detail:not(:only-child),
    .tasting-focus.active .tasting-ring {
      animation: none;
    }
  }
</style>
