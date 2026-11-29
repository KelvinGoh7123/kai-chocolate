<script lang="ts">
  import { onMount } from 'svelte';
  import ProductImage from '../ProductImage.svelte';
  import { cue } from '../../sound/cues';

  // Each photographed detail pairs with one approved, imagined sensory note. x/y find it on the
  // broken bar (KAI-IMG-06); mx/my find it inside the piece (KAI-IMG-08), where the camera goes.
  const sensoryNotes = [
    {
      detailName: 'Dark chocolate shell',
      name: 'Dark Cocoa',
      quality: 'Depth',
      description: 'Deep, rich character.',
      detail: 'A crisp wall of dark chocolate around the filling.',
      x: 27,
      y: 66,
      mx: 36,
      my: 36,
    },
    {
      detailName: 'Golden caramel filling',
      name: 'Caramel',
      quality: 'Softness',
      description: 'Golden sweetness.',
      detail: 'Glossy caramel gives way around the almonds.',
      x: 55,
      y: 50,
      mx: 42,
      my: 70,
    },
    {
      detailName: 'Roasted almond texture',
      name: 'Roasted Almond',
      quality: 'Texture',
      description: 'A satisfying crunch.',
      detail: 'Halved almonds set into the caramel.',
      x: 70.5,
      y: 52,
      mx: 71,
      my: 63,
    },
  ] as const;

  let enhanced = $state(false);
  let selectedIndex = $state<number | null>(null);
  let focusIndex = $state(0);
  let visited = $state([false, false, false]);
  // V2.12: the detail a reader is about to choose (pointer over, or keyboard focus on, its
  // control); its mark on the photograph answers before anything is selected.
  let nearIndex = $state<number | null>(null);
  // V2.11: which way the inspection moved, so the caption arrives from that side.
  let direction = $state<'next' | 'prev'>('next');
  const selected = $derived(selectedIndex === null ? null : sensoryNotes[selectedIndex]);
  const focusPoint = $derived(sensoryNotes[focusIndex]!);
  const complete = $derived(visited.every(Boolean));

  // The inspection camera: inside the piece, the selected detail is brought towards the centre
  // of the plate, never so far that an edge of the photograph shows. Modest by design: the
  // macro is a 1672-pixel photograph, so the camera frames it rather than magnifies it.
  const LENS = 1.22;
  const reach = ((LENS - 1) / (2 * LENS)) * 100;
  const clamp = (value: number) => Math.max(-reach, Math.min(reach, value));
  const camera = $derived.by(() => {
    const note = sensoryNotes[focusIndex]!;
    const tx = clamp(50 - note.mx);
    const ty = clamp(50 - note.my);
    return {
      tx,
      ty,
      // Where the detail lands on screen, for the ring.
      x: 50 + LENS * (note.mx - 50 + tx),
      y: 50 + LENS * (note.my - 50 + ty),
    };
  });
  const ringX = $derived(selected === null ? focusPoint.x : camera.x);
  const ringY = $derived(selected === null ? focusPoint.y : camera.y);
  // V2.13 the viewfinder sights what the reader is about to choose: before a selection its
  // hairlines go to the approached detail's mark on the broken bar; inside, to the camera.
  const sighted = $derived(
    selected === null && nearIndex !== null ? sensoryNotes[nearIndex]! : null,
  );
  const finderX = $derived(sighted ? sighted.x : ringX);
  const finderY = $derived(sighted ? sighted.y : ringY);

  onMount(() => {
    enhanced = true;
  });

  let macro = $state<HTMLDivElement>();
  // V2.13 a rack focus: on each new detail the inside of the piece comes into focus as the
  // camera arrives, the way a lens finds its plane. It only ever resolves to the photograph.
  function pullFocus() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    macro
      ?.querySelector('img')
      ?.animate([{ filter: 'blur(7px) brightness(0.92)' }, { filter: 'blur(0px) brightness(1)' }], {
        duration: 640,
        easing: 'cubic-bezier(0.22, 0.8, 0.2, 1)',
      });
  }

  function inspect(index: number) {
    direction = index >= focusIndex ? 'next' : 'prev';
    selectedIndex = selectedIndex === index ? null : index;
    focusIndex = index;
    visited[index] = true;
    if (selectedIndex !== null) pullFocus();
    // V2.16: a felted note for the chosen detail (heard only if sound is on).
    cue('taste', { index, open: selectedIndex !== null });
  }

  // V2.12 keyboard: the three controls are one instrument. Up and down move between them,
  // Escape closes the inspection and returns to the whole break.
  function steer(event: KeyboardEvent, index: number) {
    const buttons = Array.from(
      (event.currentTarget as HTMLElement)
        .closest('.sensory-list')
        ?.querySelectorAll<HTMLButtonElement>('button.note-trigger') ?? [],
    );
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      buttons[(index + step + buttons.length) % buttons.length]?.focus();
    } else if (event.key === 'Escape' && selectedIndex !== null) {
      event.preventDefault();
      direction = 'prev';
      cue('taste', { index: selectedIndex, open: false });
      selectedIndex = null;
    }
  }

  const pad = (index: number) => String(index + 1).padStart(2, '0');
  // Full width on every screen: on desktop the photograph opens the chapter as a full-screen
  // stage before it settles into the plate, so it is never shown above its source size.
  const sizes = '100vw';
</script>

<!-- 03 — The break. A wide shot of the broken bar; a ring and a warm light find each
     photographed detail in the photograph itself, and the caption beneath names it. The
     controls sit beside, never over, the food. -->
<section id="break" class="perfect-break" aria-labelledby="break-title">
  <div class="break-layout frame">
    <div class="break-copy">
      <span class="chapter-mark break-mark"
        ><b data-folio="03" aria-hidden="true">03</b><span>The tasting ritual</span></span
      >
      <h2 id="break-title">The perfect <span>break</span></h2>
      <p class="break-description">
        A delicate snap. A ribbon of golden caramel. The crunch of roasted almonds.
      </p>
    </div>
    <figure class="break-image shot">
      <div class="tasting-photo" class:active={selected !== null}>
        <ProductImage image="signatureBreak" {sizes} />
        {#if enhanced}
          <!-- Beneath the surface: on selection the camera goes inside one piece (KAI-IMG-08),
               opening from the detail's place on the broken bar and framing it. -->
          <div
            class="tasting-macro"
            bind:this={macro}
            class:open={selected !== null}
            style:--from-x={focusPoint.x + '%'}
            style:--from-y={focusPoint.y + '%'}
            style:--lens={LENS}
            style:--tx={camera.tx + '%'}
            style:--ty={camera.ty + '%'}
            aria-hidden="true"
          >
            <ProductImage image="interior" {sizes} decorative />
          </div>
          <div
            class="tasting-light"
            style:--spot-x={ringX + '%'}
            style:--spot-y={ringY + '%'}
            aria-hidden="true"
          ></div>
          {#each sensoryNotes as note, index (note.name)}
            <span
              class="tasting-mark"
              class:current={selectedIndex === index}
              class:near={nearIndex === index && selectedIndex !== index}
              style:--x={note.x + '%'}
              style:--y={note.y + '%'}
              aria-hidden="true"
            ></span>
          {/each}
          <!-- V2.13 the viewfinder: the plate's own corners and two hairlines that cross at
               the detail and travel with the camera, like the finder of an inspection lens. -->
          <div
            class="tasting-finder"
            class:active={selected !== null}
            class:sighting={sighted !== null}
            style:--finder-x={finderX + '%'}
            style:--finder-y={finderY + '%'}
            aria-hidden="true"
          ></div>
          <div
            class="tasting-focus"
            class:active={selected !== null}
            style:--x={ringX + '%'}
            style:--y={ringY + '%'}
            aria-hidden="true"
          >
            <!-- V2.11 an optical reticle, re-cut on every selection so it focuses on arrival. -->
            {#key selectedIndex}<span class="tasting-ring"><i></i></span>{/key}
          </div>
        {/if}
      </div>
      <figcaption class="tasting-caption" data-direction={direction}>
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
            <strong class="tasting-name">Beneath the surface</strong>
            <span class="visually-hidden">·</span>
            <span class="tasting-detail">Select an element to look inside.</span>
          {:else}
            <span class="tasting-detail">Dark chocolate, golden caramel and roasted almonds.</span>
          {/if}
        </span>
      </figcaption>
    </figure>
    <div class="sensory-notes">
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
                onclick={() => inspect(index)}
                onkeydown={(event) => steer(event, index)}
                onpointerenter={() => (nearIndex = index)}
                onpointerleave={() => (nearIndex = null)}
                onfocus={() => (nearIndex = index)}
                onblur={() => (nearIndex = null)}>{note.detailName}</button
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
        See the complete bar <span class="kai-arrow" data-dir="down-right" aria-hidden="true"
          >↘</span
        >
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
  }
  .tasting-mark.current {
    opacity: 0;
  }
  /* V2.12: approached from the list, the detail's mark is ringed in copper on the photograph,
     so the list and the photograph answer each other before a choice is made. */
  .tasting-mark {
    transition:
      opacity 300ms ease-out,
      scale 360ms cubic-bezier(0.22, 0.8, 0.2, 1),
      box-shadow 360ms ease-out;
  }
  .tasting-mark.near {
    scale: 1.5;
    box-shadow:
      0 0 0 3px rgb(22 10 7 / 0.45),
      0 0 0 4px var(--color-copper);
  }
  /* Inside the piece the marks of the broken bar no longer apply: the ring owns the plate. */
  .tasting-photo.active .tasting-mark {
    opacity: 0;
  }
  /* V2.10 Beneath the surface. The interior photograph opens as a lens from the selected
     detail's place on the broken bar, and the camera frames the detail inside: a scale of
     --lens about the centre with a shift that never shows an edge. Closing returns to the
     whole break through the same opening. */
  /* V2.11 the aperture is a facet: a diamond, like the diagonals that divide every panel of
     the mould, opening from the detail's place. It answers at once and settles in about half
     a second; switching details only moves the camera, it never re-opens. */
  .tasting-macro {
    position: absolute;
    inset: 0;
    clip-path: polygon(
      var(--from-x) var(--from-y),
      var(--from-x) var(--from-y),
      var(--from-x) var(--from-y),
      var(--from-x) var(--from-y)
    );
    pointer-events: none;
    transition: clip-path 420ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .tasting-macro.open {
    clip-path: polygon(
      var(--from-x) -160%,
      260% var(--from-y),
      var(--from-x) 260%,
      -160% var(--from-y)
    );
    transition-duration: 640ms;
    transition-timing-function: cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  .tasting-macro :global(img) {
    object-fit: cover;
    transform: scale(calc(var(--lens) + 0.1)) translate(var(--tx), var(--ty));
    transition: transform 720ms cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  .tasting-macro.open :global(img) {
    transform: scale(var(--lens)) translate(var(--tx), var(--ty));
  }
  /* V2.13 the viewfinder. Corners at the plate's own edges and two hairlines that cross at the
     detail, leaving it clear; they travel with the camera, so the eye is led across the plate
     to what is being examined. Drawn copper lines only: nothing is painted on the food. */
  .tasting-finder {
    --finder-ink: rgb(232 160 106 / 0.5);
    --finder-gap: clamp(2.4rem, 4.8cqi, 3.9rem);
    --corner: rgb(245 230 211 / 0.78);
    --arm: clamp(1rem, 2.2cqi, 1.6rem);
    --edge: clamp(0.75rem, 1.6cqi, 1.25rem);
    position: absolute;
    inset: 0;
    background:
      /* Hairlines, stopping short of the detail on every side. */
      linear-gradient(var(--finder-ink), var(--finder-ink)) 0 var(--finder-y) /
        max(0px, calc(var(--finder-x) - var(--finder-gap))) 1px,
      linear-gradient(var(--finder-ink), var(--finder-ink)) 100% var(--finder-y) /
        max(0px, calc(100% - var(--finder-x) - var(--finder-gap))) 1px,
      linear-gradient(var(--finder-ink), var(--finder-ink)) var(--finder-x) 0 / 1px
        max(0px, calc(var(--finder-y) - var(--finder-gap))),
      linear-gradient(var(--finder-ink), var(--finder-ink)) var(--finder-x) 100% / 1px
        max(0px, calc(100% - var(--finder-y) - var(--finder-gap))),
      /* Where each hairline meets the frame, a brighter index tick. */
      linear-gradient(var(--corner), var(--corner)) 0 var(--finder-y) / var(--edge) 1px,
      linear-gradient(var(--corner), var(--corner)) 100% var(--finder-y) / var(--edge) 1px,
      linear-gradient(var(--corner), var(--corner)) var(--finder-x) 0 / 1px var(--edge),
      linear-gradient(var(--corner), var(--corner)) var(--finder-x) 100% / 1px var(--edge);
    background-repeat: no-repeat;
    opacity: 0;
    pointer-events: none;
    transition:
      --finder-x 620ms cubic-bezier(0.22, 0.8, 0.2, 1),
      --finder-y 620ms cubic-bezier(0.22, 0.8, 0.2, 1),
      opacity 360ms ease-out;
  }
  /* The plate's corners, set in from its edges. */
  .tasting-finder::before {
    content: '';
    position: absolute;
    inset: clamp(0.85rem, 2cqi, 1.5rem);
    background:
      linear-gradient(var(--corner), var(--corner)) 0 0 / var(--arm) 1px,
      linear-gradient(var(--corner), var(--corner)) 0 0 / 1px var(--arm),
      linear-gradient(var(--corner), var(--corner)) 100% 0 / var(--arm) 1px,
      linear-gradient(var(--corner), var(--corner)) 100% 0 / 1px var(--arm),
      linear-gradient(var(--corner), var(--corner)) 0 100% / var(--arm) 1px,
      linear-gradient(var(--corner), var(--corner)) 0 100% / 1px var(--arm),
      linear-gradient(var(--corner), var(--corner)) 100% 100% / var(--arm) 1px,
      linear-gradient(var(--corner), var(--corner)) 100% 100% / 1px var(--arm);
    background-repeat: no-repeat;
    scale: 1.04;
    transition: scale 640ms cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  /* Approached from the list, the finder sights the detail's mark on the broken bar, faintly:
     the list and the photograph answer each other before anything is chosen. */
  .tasting-finder.sighting {
    opacity: 0.6;
  }
  .tasting-finder.active {
    opacity: 1;
  }
  .tasting-finder.active::before {
    scale: 1;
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
  /* V2.11 an optical reticle rather than a hotspot ring: four copper corners and a fine
     cross, closing onto the detail as the camera arrives. */
  .tasting-ring {
    --arm: 0.7rem;
    width: clamp(3.25rem, 6.5cqi, 5.25rem);
    height: clamp(3.25rem, 6.5cqi, 5.25rem);
    border-radius: 0;
    background:
      linear-gradient(var(--color-copper), var(--color-copper)) 0 0 / var(--arm) 1px,
      linear-gradient(var(--color-copper), var(--color-copper)) 0 0 / 1px var(--arm),
      linear-gradient(var(--color-copper), var(--color-copper)) 100% 0 / var(--arm) 1px,
      linear-gradient(var(--color-copper), var(--color-copper)) 100% 0 / 1px var(--arm),
      linear-gradient(var(--color-copper), var(--color-copper)) 0 100% / var(--arm) 1px,
      linear-gradient(var(--color-copper), var(--color-copper)) 0 100% / 1px var(--arm),
      linear-gradient(var(--color-copper), var(--color-copper)) 100% 100% / var(--arm) 1px,
      linear-gradient(var(--color-copper), var(--color-copper)) 100% 100% / 1px var(--arm);
    background-repeat: no-repeat;
    filter: drop-shadow(0 0 1px rgb(22 10 7 / 0.8));
  }
  /* The cross: two hairlines through the centre, short of the corners. */
  .tasting-ring i {
    position: absolute;
    inset: 32%;
    background:
      linear-gradient(rgb(245 230 211 / 0.7), rgb(245 230 211 / 0.7)) 50% 0 / 1px 30% no-repeat,
      linear-gradient(rgb(245 230 211 / 0.7), rgb(245 230 211 / 0.7)) 50% 100% / 1px 30% no-repeat,
      linear-gradient(rgb(245 230 211 / 0.7), rgb(245 230 211 / 0.7)) 0 50% / 30% 1px no-repeat,
      linear-gradient(rgb(245 230 211 / 0.7), rgb(245 230 211 / 0.7)) 100% 50% / 30% 1px no-repeat;
  }
  /* On arrival the reticle pulls focus: it closes from wide onto the detail. */
  .tasting-focus.active .tasting-ring {
    animation: ring-focus 460ms cubic-bezier(0.16, 1, 0.3, 1) 80ms both;
  }
  @keyframes ring-focus {
    from {
      scale: 1.45;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
  .tasting-focus::after {
    width: 3px;
    height: 3px;
    background: var(--color-cream);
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
  /* Stepping back through the details rules the words in from the other side. */
  .tasting-caption[data-direction='prev'] :is(.tasting-name, .tasting-quality span) {
    animation-name: caption-rule-back;
  }
  @keyframes caption-rule-back {
    from {
      clip-path: inset(-20% 0% -20% 100%);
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
  }
  .tasting-finale.ready {
    color: var(--color-copper);
  }
  /* Once all three details are seen, the arrow rests a step along its way. */
  .tasting-finale.ready span {
    translate: 0.18em 0.18em;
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
    .note-trigger {
      min-height: 3rem;
    }
  }
  /* V2.13 phones: the plate is the instrument's eyepiece. On a tall phone the photograph and
     its caption stay at the top of the screen (native CSS sticky, nothing held, nothing
     scrolled for the reader) while the three controls pass beneath them, so every choice is
     seen happening; they let go with the list. Only where plate and caption fit in half the
     screen; short phones, landscape and wider screens keep the V2.12 flow. */
  @media (max-width: 40rem) and (max-aspect-ratio: 1 / 2) {
    .break-image {
      position: sticky;
      top: 0;
      z-index: 2;
      background: var(--color-espresso);
    }
    /* The list passes under a soft edge rather than a cut. */
    .break-image::after {
      content: '';
      position: absolute;
      inset: 100% 0 auto;
      height: 1.5rem;
      background: linear-gradient(var(--color-espresso), rgb(22 10 7 / 0));
      pointer-events: none;
    }
    /* Keyboard focus never lands beneath the plate. */
    .sensory-note {
      scroll-margin-top: calc(56.3vw + 10rem);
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
    .tasting-macro,
    .tasting-macro :global(img),
    .tasting-finder,
    .tasting-finder::before,
    .tasting-light,
    .tasting-mark,
    .tasting-focus,
    .sensory-note > *,
    .note-quality,
    .sensory-note::after,
    .note-index::after,
    button.note-trigger,
    button.note-trigger::after,
    .tasting-finale {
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
