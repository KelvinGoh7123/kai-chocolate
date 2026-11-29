<script lang="ts">
  import { onMount } from 'svelte';
  import { LINES, PLATE, REST, engraveMould, pose } from '../engraving/mould';

  // KAI V2.19 The engraver's plate. After the last shot's lights go down, the bar is drawn in
  // copper as a line engraving of the canonical mould: the rim, the grooves, the ridges of the
  // eight pyramids, then the fine lines of every other facet, cut one by one, and last the KAI
  // emboss; the camera turns a few degrees as it is drawn and a foil light crosses the finished
  // plate. A drawing, never a photograph: no media, no product facts beyond the approved ones.
  //
  // The motion runtime owns the scroll: it sends the drawing's progress (0 to 1) as a
  // `kai:plate` event. Without it (no scripts, reduced motion, a failed start) the plate is
  // simply drawn, at its resting pose.
  let progress = $state<number | null>(null);
  let figure: HTMLElement | undefined = $state();
  let svg: SVGSVGElement | undefined = $state();
  // One screen pixel in the plate's own units, so line weights stay hairlines at every size.
  let px = $state(1);

  const span = (p: number, from: number, to: number) =>
    Math.min(1, Math.max(0, (p - from) / (to - from)));
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

  // The choreography, in the drawing's progress. Panels are cut from the top of the bar down.
  const T = {
    contour: [0, 0.15],
    sides: [0.1, 0.24],
    grooves: [0.12, 0.34],
    ridges: [0.24, 0.48],
    hatch: [0.36, 0.82],
    facets: [0.42, 0.8],
    emboss: [0.78, 0.9],
    turn: [0, 0.92],
    sheen: [0.84, 1],
  } as const;

  const p = $derived(progress ?? 1);
  const plate = $derived(engraveMould(progress === null ? REST : pose(ease(span(p, ...T.turn)))));
  // Each of the eight panels has its own window inside a stage, so they follow one another.
  const panel = (stage: readonly [number, number], index: number, width = 0.34) => {
    const [from, to] = stage;
    const step = ((to - from) * (1 - width)) / 7;
    const start = from + index * step;
    return span(p, start, start + (to - from) * width);
  };
  // The fine lines: within its panel's window each line is cut after the one before.
  const cut = (index: number, line: number) => {
    const t = panel(T.hatch, index, 0.2) * (LINES + 3);
    return Math.min(1, Math.max(0, t - line));
  };
  const offset = (drawn: number) => (1000 * (1 - drawn)).toFixed(1);
  const sheen = $derived(progress === null ? -1 : span(p, ...T.sheen));

  onMount(() => {
    const listen = (event: Event) => {
      progress = (event as CustomEvent<number | null>).detail;
    };
    figure?.addEventListener('kai:plate', listen);
    const fit = new ResizeObserver(() => {
      const width = svg?.getBoundingClientRect().width ?? 0;
      if (width) px = PLATE.width / width;
    });
    if (svg) fit.observe(svg);
    return () => {
      figure?.removeEventListener('kai:plate', listen);
      fit.disconnect();
    };
  });
</script>

<div class="engraving" bind:this={figure}>
  <figure class="engraving-stage">
    <svg
      class="engraving-plate"
      bind:this={svg}
      style:--px={px}
      viewBox="0 0 {PLATE.width} {PLATE.height}"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <!-- The foil light: a pale copper band that crosses the finished plate once. -->
        <linearGradient
          id="engraving-sheen"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2={PLATE.width}
          y2={PLATE.height * 0.4}
          gradientTransform="translate({((sheen * 2 - 1) * PLATE.width).toFixed(1)} 0)"
        >
          <stop offset="0" stop-color="#c67c48" />
          <stop offset="0.38" stop-color="#c67c48" />
          <stop offset="0.5" stop-color="#f6d6b4" />
          <stop offset="0.62" stop-color="#c67c48" />
          <stop offset="1" stop-color="#c67c48" />
        </linearGradient>
      </defs>
      <!-- The facets take the lamp once their ridges are cut: a sculpted surface, not a fill. -->
      <g class="engraving-facets" style:opacity={span(p, ...T.facets)}>
        {#each plate.facets as panelFacets, i (i)}
          {#each panelFacets as facet, j (j)}
            <path d={facet.d} fill-opacity={(0.012 + facet.light ** 2.2 * 0.3).toFixed(3)} />
          {/each}
        {/each}
      </g>
      <g class="engraving-lines">
        {#each plate.contour as d, i (i)}
          <path
            class="contour"
            {d}
            pathLength="1000"
            stroke-dashoffset={offset(span(p, ...T.contour))}
          />
        {/each}
        {#each plate.sides as d, i (i)}
          <path
            class="side"
            {d}
            pathLength="1000"
            stroke-dashoffset={offset(span(p, T.sides[0] + i * 0.02, T.sides[1]))}
          />
        {/each}
        {#each plate.grooves as d, i (i)}
          <path
            class="groove"
            {d}
            pathLength="1000"
            stroke-dashoffset={offset(panel(T.grooves, i))}
          />
        {/each}
        {#each plate.ridges as d, i (i)}
          <path
            class="ridge"
            {d}
            pathLength="1000"
            stroke-dashoffset={offset(panel(T.ridges, i))}
          />
        {/each}
        {#each plate.hatch as panelLines, i (i)}
          {#each panelLines as d, j (j)}
            <path class="hatch" {d} pathLength="1000" stroke-dashoffset={offset(cut(i, j))} />
          {/each}
        {/each}
        <text
          class="emboss"
          transform={plate.emboss.matrix}
          font-size={plate.emboss.size}
          style:--emboss={span(p, ...T.emboss)}>KAI</text
        >
      </g>
    </svg>
    <figcaption class="engraving-caption">
      <span class="engraving-mark">The plate</span>
      <span class="engraving-line">Eight sculptural panels. One KAI emboss.</span>
      <span class="engraving-note">Drawn in copper, line by line.</span>
    </figcaption>
  </figure>
</div>

<style>
  .engraving {
    position: relative;
    margin-top: clamp(3rem, 7vw, 6rem);
  }
  .engraving-stage {
    position: relative;
    display: grid;
    gap: clamp(1.25rem, 3vw, 2rem);
    width: min(100%, var(--content-width));
    margin-inline: auto;
    padding-inline: var(--gutter);
  }
  /* A low lamp over the plate: only a warm darkness, never a highlight on a photograph. */
  .engraving-stage::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: radial-gradient(
      48% 52% at 58% 48%,
      rgb(198 124 72 / 0.11),
      rgb(198 124 72 / 0.04) 55%,
      transparent 80%
    );
    pointer-events: none;
  }
  .engraving-plate {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }
  .engraving-facets path {
    fill: #c67c48;
    stroke: none;
  }
  .engraving-lines path {
    fill: none;
    stroke: url(#engraving-sheen);
    stroke-linecap: round;
    stroke-linejoin: round;
    /* Widths in screen pixels at any size (--px is one screen pixel in the plate's units). A
       non-scaling stroke would measure its dashes on screen and break the pathLength draw. */
    stroke-width: calc(var(--px, 1) * 1);
    stroke-dasharray: 1000;
  }
  .engraving-lines .contour {
    stroke-width: calc(var(--px, 1) * 1.35);
  }
  .engraving-lines .side {
    stroke-width: calc(var(--px, 1) * 0.7);
    opacity: 0.55;
  }
  .engraving-lines .groove {
    stroke-width: calc(var(--px, 1) * 0.9);
    opacity: 0.85;
  }
  .engraving-lines .hatch {
    stroke-width: calc(var(--px, 1) * 0.65);
    opacity: 0.82;
  }
  /* The emboss, set in the lockup's light, tracked sans and cut in from its first letter. */
  .emboss {
    fill: #e8a06a;
    font-family: var(--font-body);
    font-weight: 400;
    letter-spacing: 0.2em;
    text-anchor: middle;
    dominant-baseline: middle;
    clip-path: inset(-20% calc((1 - var(--emboss, 1)) * 105%) -20% -5%);
  }
  .engraving-caption {
    display: grid;
    gap: 0.4rem;
    max-width: 24rem;
  }
  .engraving-mark {
    display: inline-flex;
    align-items: center;
    gap: 0.9rem;
    margin-bottom: 0.35rem;
    color: var(--color-copper);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  .engraving-mark::before {
    content: '';
    width: clamp(1.5rem, 3vw, 2.75rem);
    height: 1px;
    background: currentColor;
  }
  .engraving-line {
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 1.1rem + 1.4vw, 2.6rem);
    line-height: 1.08;
    text-wrap: balance;
  }
  .engraving-note {
    color: #f0c8a0;
    font-family: var(--font-display);
    font-size: clamp(1.15rem, 0.95rem + 0.6vw, 1.5rem);
  }
  /* Phones and tablets: the plate runs a little past the gutters, so the bar keeps its size. */
  @media (max-width: 63.99rem) {
    .engraving-plate {
      width: calc(100% + var(--gutter));
      margin-inline-start: calc(var(--gutter) * -0.5);
    }
  }
  /* The hold, set by the motion runtime on wide, tall screens with motion: the stage stays on
     screen (CSS sticky) through a runway in which the plate is cut. Nothing in it is a
     control, and every moment of the runway changes the drawing. */
  :global(.campaign[data-plate='hold']) .engraving {
    --plate-runway: 90vh;
    height: calc(100vh + var(--plate-runway));
  }
  :global(.campaign[data-plate='hold']) .engraving-stage {
    position: sticky;
    top: 0;
    min-height: 100vh;
  }
  /* Wide screens: the plate fills the screen beside its caption. */
  @media (min-width: 64rem) {
    .engraving-stage {
      grid-template-columns: minmax(18rem, 0.32fr) 1fr;
      align-items: end;
      min-height: min(100svh, 62rem);
      padding-block: clamp(2rem, 6vh, 4rem);
    }
    .engraving-plate {
      grid-column: 2;
      grid-row: 1;
      align-self: center;
      max-height: calc(100svh - 8rem);
    }
    .engraving-caption {
      grid-column: 1;
      grid-row: 1;
      padding-bottom: clamp(1rem, 8vh, 6rem);
    }
  }
</style>
