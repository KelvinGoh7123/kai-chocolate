<script lang="ts">
  import { onMount } from 'svelte';
  import { LINES, PLATE, REST, engraveMould, pose } from '../engraving/mould';

  // KAI V2.19 The engraver's plate, V2.20 the closing transformation. As the last shot's
  // lights go down, the bar is drawn in copper as a line engraving of the canonical mould: the
  // rim, the grooves, the ridges of the eight pyramids, then the fine lines of every other
  // facet, cut one by one, and last the KAI emboss. The camera settles from a raking view to the
  // bar face-on and upright, as it stood in the photograph, and a foil light crosses the
  // finished plate. Then (motion runtime) the camera pushes into the emboss until it is the
  // closing KAI lockup. A drawing, never a photograph: no media, no facts.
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
      // Layout width: the closing camera's push is a transform and must not thicken lines.
      const width = svg?.clientWidth || 0;
      if (width) px = PLATE.width / width;
    });
    if (svg) fit.observe(svg);
    return () => {
      figure?.removeEventListener('kai:plate', listen);
      fit.disconnect();
    };
  });
</script>

<!-- V2.20: no caption of its own. The plate is the closing stage's picture; its words are the
     end card that follows it ("Crafted for the Moment.", the KAI lockup), which the motion
     runtime brings in as the plate resolves into the lockup. -->
<div class="engraving" bind:this={figure}>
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
    <g class="engraving-depth">
      <g class="engraving-facets" style:opacity={span(p, ...T.facets)}>
        {#each plate.facets as panelFacets, i (i)}
          {#each panelFacets as facet, j (j)}
            <path d={facet.d} fill-opacity={(0.012 + facet.light ** 2.2 * 0.3).toFixed(3)} />
          {/each}
        {/each}
      </g>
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
        <path class="ridge" {d} pathLength="1000" stroke-dashoffset={offset(panel(T.ridges, i))} />
      {/each}
      {#each plate.hatch as panelLines, i (i)}
        {#each panelLines as d, j (j)}
          <path class="hatch" {d} pathLength="1000" stroke-dashoffset={offset(cut(i, j))} />
        {/each}
      {/each}
    </g>
    <text
      class="emboss"
      transform={plate.emboss.matrix}
      font-size={plate.emboss.size}
      style:--emboss={span(p, ...T.emboss)}>KAI</text
    >
  </svg>
</div>

<style>
  .engraving {
    position: relative;
    display: grid;
    place-items: center;
    width: min(100%, var(--content-width));
    margin-inline: auto;
    padding-inline: var(--gutter);
    transform-origin: 0 0;
  }
  /* A low lamp over the plate: only a warm darkness, never a highlight on a photograph. */
  .engraving::before {
    content: '';
    position: absolute;
    inset: -10% 0;
    z-index: -1;
    background: radial-gradient(
      40% 46% at 50% 48%,
      rgb(198 124 72 / 0.1),
      rgb(198 124 72 / 0.035) 55%,
      transparent 80%
    );
    pointer-events: none;
  }
  .engraving-plate {
    display: block;
    width: min(100%, 26rem);
    height: auto;
    max-height: min(78svh, 46rem);
    overflow: visible;
  }
  /* Phones and tablets: the plate draws as it passes, so it keeps to part of the screen and
     the end card it hands its mark to follows close beneath. */
  @media (max-width: 63.99rem) {
    .engraving-plate {
      max-height: 58svh;
    }
  }
  .engraving-facets path {
    fill: #c67c48;
    stroke: none;
  }
  .engraving-lines {
    opacity: var(--lines, 1);
  }
  /* The lamp's light on the facets leaves with the lines as the camera pushes past them. */
  .engraving-depth {
    opacity: var(--lines, 1);
  }
  .engraving-lines path {
    fill: none;
    stroke: url(#engraving-sheen);
    stroke-linecap: round;
    stroke-linejoin: round;
    /* Widths in screen pixels at any size (--px is one screen pixel in the plate's units; the
       closing camera's push then thickens them as the camera nears the plate). A non-scaling
       stroke would measure its dashes on screen and break the pathLength draw. */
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
  /* The emboss, set exactly as the closing lockup (the wrapper's light, tracked sans, the same
     tracking), cut in from its first letter. While the lockup takes it over (--handover) it
     gives way to the lockup itself. */
  .emboss {
    fill: #e8a06a;
    font-family: var(--font-body);
    font-weight: 400;
    letter-spacing: 0.12em;
    text-anchor: middle;
    dominant-baseline: central;
    opacity: calc(1 - var(--handover, 0));
    clip-path: inset(-20% calc((1 - var(--emboss, 1)) * 105%) -20% -5%);
  }
</style>
