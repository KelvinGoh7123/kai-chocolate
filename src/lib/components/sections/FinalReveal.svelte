<script lang="ts">
  import { onMount } from 'svelte';
  import ProductImage from '../ProductImage.svelte';
  import EngravedPlate from '../EngravedPlate.svelte';

  // KAI V2.14 The Midnight Caramel Edition. The last shot is also the product's credits: each
  // entry stands beneath the object it describes in the photograph (KAI-IMG-01, the master
  // reference). Every fact is printed on the approved wrapper or seen on the bar; the only
  // sensory line is marked as imagined. x/y find each object in the photograph, in percent.
  const edition = [
    {
      id: 'wrapper',
      title: 'The wrapper',
      x: 37,
      y: 40,
      facts: [
        ['Edition', 'Midnight Caramel'],
        ['Brand', 'KAI Chocolate'],
        ['Format', '70 g, as printed'],
      ],
    },
    {
      id: 'bar',
      title: 'The bar',
      x: 56,
      y: 47,
      facts: [
        ['Form', 'Eight sculptural panels'],
        ['Mark', 'One KAI emboss'],
        ['Shell', 'Dark chocolate'],
      ],
    },
    {
      id: 'pieces',
      title: 'Inside',
      x: 78,
      y: 70,
      facts: [
        ['Filling', 'Golden caramel'],
        ['Crunch', 'Roasted almonds'],
        ['Character', 'Depth, softness, texture*'],
      ],
    },
  ] as const;

  // V2.17 precision annotation. Each object has one anchor, the detail its headline names (the
  // wrapper's copper peaks, the KAI emboss, the golden caramel), and one pool of light, both in
  // the photograph's own pixels (KAI-IMG-01 is 1672 x 941). They are mapped through the image's
  // object-fit and live transform, so a leader lands on the same detail at every size, while
  // the entrance scale settles and while the page scrolls. Decoration only: every fact is
  // always printed in the list, so nothing is hidden behind the pointer.
  const SOURCE = { width: 1672, height: 941 };
  const marks = {
    wrapper: { anchor: [616, 548], light: [620, 430, 250, 390] },
    bar: { anchor: [998, 488], light: [938, 488, 230, 330] },
    pieces: { anchor: [1252, 630], light: [1268, 690, 270, 190] },
  } as const;
  // The leader's angled run follows the bar's engraving: 23 degrees off the vertical (113deg).
  const SLANT = Math.tan((23 * Math.PI) / 180);
  const RING = 4.5;

  type Leader = { d: string; rest: number; ax: number; ay: number };
  // Wide screens draw the register marks and leaders (with scripts; without them the CSS
  // register marks remain). Fine pointers also sight an object.
  let wide = $state(false);
  let enhanced = $state(false);
  let sighted = $state<number | null>(null);
  let leaders = $state<Leader[]>([]);
  let light = $state<{ x: number; y: number; rx: number; ry: number } | null>(null);
  let plate: HTMLDivElement | undefined = $state();
  let figure: HTMLElement | undefined = $state();

  // Where a point of the photograph is on screen now: object-fit cover, any object-position
  // (percentages share out the spare room) and any transform the motion runtime has on it.
  function project(img: HTMLImageElement) {
    const box = img.getBoundingClientRect();
    const scale = Math.max(box.width / SOURCE.width, box.height / SOURCE.height);
    const [px = '50%', py = '50%'] = getComputedStyle(img).objectPosition.split(' ');
    const offset = (value: string, spare: number, zoom: number) =>
      value.endsWith('%') ? (parseFloat(value) / 100) * spare : (parseFloat(value) || 0) * zoom;
    // getBoundingClientRect includes the transform; lengths in object-position do not.
    const zoom = box.width / (img.offsetWidth || box.width);
    const left = box.left + offset(px, box.width - SOURCE.width * scale, zoom);
    const top = box.top + offset(py, box.height - SOURCE.height * scale, zoom);
    return (x: number, y: number) => [left + x * scale, top + y * scale, scale] as const;
  }

  function measure() {
    const img = figure?.querySelector('img');
    if (!wide || !plate || !figure || !img) return;
    const at = project(img);
    const base = plate.getBoundingClientRect();
    const frame = figure.getBoundingClientRect();
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    // The resting register mark: the same length as V2.14's rule.
    const rest = Math.min(Math.max(2.25 * rem, innerWidth * 0.04), 3.5 * rem);
    leaders = edition.map(({ id }) => {
      // The credit's resting place in the plate (layout, so its rising entrance is ignored).
      let entry = plate!.querySelector<HTMLElement>(`[data-entry="${id}"]`)!;
      let x = 0;
      let foot = 0.35 * rem;
      while (entry && entry !== plate) {
        x += entry.offsetLeft;
        foot += entry.offsetTop;
        entry = entry.offsetParent as HTMLElement;
      }
      const [sx, sy] = at(marks[id].anchor[0], marks[id].anchor[1]);
      // Plate coordinates; the anchor never leaves the visible frame.
      const ax = sx - base.left;
      const ay = Math.min(Math.max(sy, frame.top + 12), frame.bottom - 12) - base.top;
      // A straight rise from the credit, then one angled run onto the detail. The run starts
      // above the resting mark, so at rest every mark is the same short vertical rule.
      const dx = ax - x;
      const knee = Math.min(ay + Math.max(Math.abs(dx) / SLANT, RING * 3), foot - rest - 6);
      const run = Math.hypot(dx, knee - ay) || 1;
      const ex = ax - (dx / run) * RING;
      const ey = ay + ((knee - ay) / run) * RING;
      const total = foot - knee + Math.hypot(ex - x, knee - ey);
      return {
        d: `M${x.toFixed(1)} ${foot.toFixed(1)}V${knee.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`,
        rest: Math.max(0, 1000 - (rest / total) * 1000),
        ax,
        ay,
      };
    });
    if (sighted !== null) {
      const [cx, cy, rx, ry] = marks[edition[sighted]!.id].light;
      const [lx, ly, scale] = at(cx, cy);
      light = { x: lx - frame.left, y: ly - frame.top, rx: rx * scale, ry: ry * scale };
    }
  }

  let frameRequest = 0;
  const schedule = () => {
    if (!frameRequest)
      frameRequest = requestAnimationFrame(() => {
        frameRequest = 0;
        measure();
      });
  };
  $effect(() => {
    void sighted;
    schedule();
  });

  onMount(() => {
    enhanced = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const query = matchMedia('(min-width: 64rem)');
    const fit = () => {
      wide = query.matches;
      schedule();
    };
    fit();
    query.addEventListener('change', fit);
    // Scrolling matters only while the shot is near the screen (its entrance scale settles
    // under its credits).
    // The camera's scrub eases on for a moment after the last scroll event, so the leaders
    // keep following it for 1.2 s.
    let near = false;
    let until = 0;
    let follow = 0;
    const track = () => {
      measure();
      follow = performance.now() < until ? requestAnimationFrame(track) : 0;
    };
    const kick = () => {
      until = performance.now() + 1200;
      follow ||= requestAnimationFrame(track);
    };
    const scroll = () => near && kick();
    const watch = new IntersectionObserver(([record]) => {
      near = !!record?.isIntersecting;
      if (near) kick();
    });
    const resize = new ResizeObserver(schedule);
    if (plate) {
      watch.observe(plate);
      resize.observe(plate);
    }
    const img = figure?.querySelector('img');
    img?.addEventListener('load', schedule);
    addEventListener('scroll', scroll, { passive: true });
    return () => {
      query.removeEventListener('change', fit);
      watch.disconnect();
      resize.disconnect();
      img?.removeEventListener('load', schedule);
      removeEventListener('scroll', scroll);
      cancelAnimationFrame(frameRequest);
      cancelAnimationFrame(follow);
    };
  });
</script>

<!-- 05 — The moment. The last shot of the commercial: the complete product at full screen
     width with its credits beneath, then the end slate on black: the line, then the copper
     KAI lockup. -->
<section id="reveal" class="reveal" aria-labelledby="reveal-title">
  <div class="reveal-head frame">
    <span class="chapter-mark reveal-folio"
      ><b data-folio="05" aria-hidden="true">05</b><span>The moment</span></span
    >
  </div>
  <!-- Phones: the shot stays at the top of the screen while its credits pass beneath it, and
       the camera finds each object in turn (motion only). Wide screens: no hold. -->
  <div class="reveal-plate" bind:this={plate}>
    <figure class="reveal-image shot" bind:this={figure}>
      <ProductImage image="master" sizes="(max-width: 1023px) 135vw, 100vw" fit="cover" />
      {#if enhanced}
        <span
          class="edition-sight"
          class:on={sighted !== null && light !== null}
          style:--sx={(light?.x ?? 0) + 'px'}
          style:--sy={(light?.y ?? 0) + 'px'}
          style:--rx={(light?.rx ?? 0) + 'px'}
          style:--ry={(light?.ry ?? 0) + 'px'}
          aria-hidden="true"
        ></span>
      {/if}
    </figure>
    <!-- V2.17: one copper leader per credit, from its register mark to the detail it names,
         drawn in the plate's own pixels so the credits and the photograph share one system. -->
    {#if wide && leaders.length === edition.length}
      <svg class="edition-leaders" aria-hidden="true">
        {#each leaders as leader, index (index)}
          <g class="leader" class:on={sighted === index} style:--rest={leader.rest}>
            <path d={leader.d} pathLength="1000" />
            <circle cx={leader.ax} cy={leader.ay} r={RING} />
          </g>
        {/each}
      </svg>
    {/if}
    <div
      class="edition"
      class:drawn={wide && leaders.length === edition.length}
      role="group"
      aria-labelledby="edition-title"
    >
      <div class="edition-head">
        <p id="edition-title" class="edition-title">The Midnight Caramel Edition</p>
        <p class="edition-note">
          Read from the wrapper and the bar of a fictional design. *Imagined, not a tasting claim.
        </p>
      </div>
      {#each edition as entry, index (entry.id)}
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
          class="edition-entry"
          class:sighted={sighted === index}
          data-entry={entry.id}
          onpointerenter={() => enhanced && (sighted = index)}
          onpointerleave={() => (sighted = null)}
        >
          <p class="entry-title">{entry.title}</p>
          <dl>
            {#each entry.facts as [term, value] (term)}
              <div class="fact">
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            {/each}
          </dl>
        </div>
      {/each}
    </div>
  </div>
  <!-- V2.20 the closing transformation: the lights are down; the bar is drawn in copper, face-on
       as it stood in the photograph, and the camera pushes into its KAI emboss until it is the
       end card's lockup. One stage: on wide, tall screens with motion it holds (CSS sticky, no
       controls) while this happens; elsewhere the plate is drawn as it passes and the lockup
       lifts from it into the end card. Without scripts both simply stand, drawn. -->
  <div class="closing">
    <div class="closing-stage">
      <EngravedPlate />
      <div class="reveal-slate frame">
        <!-- The end card: the brand first, the mark the bar carries, then the line that
             completes it. -->
        <p class="reveal-copy">
          <span class="reveal-kai">KAI</span>
          <span class="reveal-line">Chocolate &#8212; Midnight Caramel</span>
        </p>
        <h2 id="reveal-title">
          <span class="word">Crafted</span> <span class="word">for</span>
          <span class="word">the</span> <span class="word">Moment.</span>
        </h2>
      </div>
    </div>
  </div>
</section>

<style>
  .reveal {
    container-type: inline-size;
    padding-block: clamp(1.75rem, 3.5vw, 3.5rem) clamp(4.5rem, 9vw, 9rem);
    /* V2.11: the evening's warmth carries over the cut. The cocoa of the Midnight Ritual
       lingers as a low ember at the top of the last shot instead of a black gap. */
    background: linear-gradient(rgb(68 37 23), transparent min(46vh, 30rem)), var(--color-espresso);
  }
  .reveal-head {
    display: flex;
    justify-content: center;
  }
  .reveal-folio {
    justify-content: center;
  }
  /* Full screen width, unframed. The source ratio is kept wherever the screen is wide. */
  .reveal-image {
    position: relative;
    aspect-ratio: 1672 / 941;
    max-height: 100svh;
    overflow: clip;
  }
  .reveal-image::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, var(--color-espresso), transparent 16%);
    pointer-events: none;
  }
  /* V2.12 the lights go down: as the shot leaves for the end slate, the room darkens from the
     edges in, and the wrapper and the bar at its heart are the last things lit. --dusk is
     written by the motion runtime on wide screens (0 at rest); it only takes light away. */
  .reveal-image::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: radial-gradient(
      70% 85% at 34% 46%,
      rgb(14 7 5 / 0.18) 0%,
      rgb(14 7 5 / 0.5) 55%,
      rgb(14 7 5 / 0.86) 100%
    );
    opacity: var(--dusk, 0);
    pointer-events: none;
  }
  /* V2.14 the sighting, V2.17 tuned: the room dims gently around the object being read about,
     shaped to that object (its own pool, mapped from the photograph's pixels), so the object
     keeps its full light and the rest of the shot stays legible. Only takes light away;
     transparent at rest. */
  .edition-sight {
    position: absolute;
    inset: 0;
    z-index: 2;
    opacity: 0;
    pointer-events: none;
    background: rgb(10 5 3 / 0.36);
    mask-image: radial-gradient(
      var(--rx) var(--ry) at var(--sx) var(--sy),
      transparent 0 62%,
      #000 100%
    );
    transition: opacity 480ms cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  .edition-sight.on {
    opacity: 1;
  }
  .reveal-plate {
    position: relative;
  }
  /* V2.17 the leaders: one SVG layer over the shot and its credits, so a leader is a single
     continuous copper line from the credit's register mark to its detail. Every leader has the
     same weight, colour, opacity and timing. At rest only the register mark is drawn, beneath
     the photograph's dark foot as before. */
  .edition-leaders {
    position: absolute;
    inset: 0;
    z-index: 3;
    width: 100%;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  .leader path {
    fill: none;
    stroke: var(--color-copper);
    stroke-width: 1px;
    stroke-linecap: square;
    stroke-linejoin: miter;
    stroke-dasharray: 1000 1000;
    stroke-dashoffset: var(--rest);
    vector-effect: non-scaling-stroke;
    transition: stroke-dashoffset 380ms cubic-bezier(0.4, 0, 0.6, 1);
  }
  .leader circle {
    fill: none;
    stroke: var(--color-copper);
    stroke-width: 1px;
    opacity: 0;
    scale: 0.4;
    transform-box: fill-box;
    transform-origin: center;
    transition:
      opacity 160ms ease-out,
      scale 160ms ease-out;
  }
  .leader.on path {
    stroke-dashoffset: 0;
    transition: stroke-dashoffset 640ms cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  /* The ring closes on the detail as the line arrives. */
  .leader.on circle {
    opacity: 1;
    scale: 1;
    transition:
      opacity 260ms ease-out 520ms,
      scale 360ms cubic-bezier(0.22, 0.8, 0.2, 1) 520ms;
  }

  /* The credits. Phones and tablets: a quiet ledger beneath the shot. */
  .edition {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(1.5rem, 4vw, 2.25rem);
    width: min(100%, var(--content-width));
    margin-inline: auto;
    padding: clamp(1.75rem, 4vw, 2.75rem) var(--gutter) 0;
  }
  /* V2.15: the edition's name is a quiet kicker, like a film's title card credit, so the
     photograph and the three headline values carry the hierarchy and "Midnight Caramel" is
     not set large twice. */
  .edition-title {
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.5;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--color-cream);
  }
  /* An inline rule, so the kicker wraps like text when it is enlarged. */
  .edition-title::before {
    content: '';
    display: inline-block;
    width: 2.2rem;
    height: 1px;
    margin-inline-end: 0.9rem;
    vertical-align: 0.3em;
    background: var(--color-copper);
  }
  .edition-note {
    max-width: 32ch;
    margin-top: 0.75rem;
    font-size: 0.8125rem;
    line-height: 1.55;
    color: rgb(245 230 211 / 0.72);
  }
  .edition-entry {
    position: relative;
    padding-top: 0.95rem;
    border-top: 1px solid rgb(198 124 72 / 0.4);
  }
  .entry-title {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--color-copper);
  }
  dl {
    display: grid;
    gap: 0.3rem;
    margin: 0.7rem 0 0;
  }
  .fact {
    display: grid;
    grid-template-columns: 6.5rem minmax(0, 1fr);
    align-items: baseline;
    gap: 1rem;
  }
  dt {
    font-size: 0.8125rem;
    color: rgb(245 230 211 / 0.68);
  }
  dd {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(1.25rem, 1.1rem + 0.45vw, 1.55rem);
    line-height: 1.2;
    color: var(--color-cream);
    overflow-wrap: break-word;
  }
  /* V2.15 one headline per object: the first fact of each entry is its name in the photograph
     (the edition, the form, the filling), set large; the other two are its quieter credits. */
  .fact:first-child dd {
    font-size: clamp(1.75rem, 1.2rem + 1.6vw, 2.75rem);
    line-height: 1.02;
  }
  .fact:first-child + .fact {
    margin-top: 0.35rem;
  }

  /* Phones and tablets: each entry is one line of credits in the serif, its terms kept for
     assistive technology only, so the ledger stays short beneath the shot. */
  @media (max-width: 63.99rem) {
    .edition {
      gap: 1.1rem;
    }
    .edition-head {
      margin-bottom: 0.4rem;
    }
    dl {
      display: block;
      margin-top: 0.45rem;
    }
    .fact {
      display: inline;
    }
    dt {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    /* A fact breaks inside itself only when it cannot fit a line (enlarged text). */
    dd {
      display: inline-block;
      max-width: 100%;
    }
    .fact:not(:first-child, :last-child) dd::after {
      content: ' ·';
      color: var(--color-copper);
    }
    .fact:not(:first-child, :last-child)::after {
      content: ' ';
    }
    /* The headline value stands on its own line; its two credits follow on one quieter line. */
    .fact:first-child {
      display: block;
      margin-bottom: 0.3rem;
    }
    .fact:not(:first-child) dd {
      font-size: clamp(1.1rem, 1rem + 0.4vw, 1.3rem);
      color: rgb(245 230 211 / 0.86);
    }
  }
  /* Phase 4D: tablets and phones on their side. The edition's name and its note stand on the
     left like a title card's credit; the three entries run down the right, so the ledger uses
     the width instead of a phone's single column. A media query in rem, so enlarged text falls
     back to the single column. */
  @media (min-width: 40rem) and (max-width: 63.99rem) {
    .edition {
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
      column-gap: clamp(2rem, 5vw, 3.5rem);
      align-items: start;
    }
    .edition-head {
      grid-column: 1;
      grid-row: 1 / span 3;
    }
    .edition-entry {
      grid-column: 2;
    }
  }
  /* Wide screens: each entry stands beneath its object. The entry's copper register mark sits
     exactly under the object's centre (--ex, in percent of the screen), so the photograph and
     its credits are read as one composition. */
  @media (min-width: 64rem) {
    /* V2.17: on screens wider than the photograph (a browser window under its toolbars, an
       ultra-wide display) the shot is capped at the screen's height and used to sit at the
       left with an empty band beside it, while the credits spread across the whole width, up to
       hundreds of pixels from their objects. The shot and its credits now share one centred width. */
    .reveal-image,
    .edition {
      width: min(100%, calc(100svh * 1672 / 941));
      margin-inline: auto;
    }
    .edition {
      grid-template-columns: repeat(100, minmax(0, 1fr));
      column-gap: 0;
      padding: clamp(1.25rem, 2.2vw, 2rem) 0 0;
    }
    .edition-head {
      grid-column: 6 / 34;
      grid-row: 1;
    }
    .edition-entry {
      grid-row: 1;
      padding-top: 1.1rem;
      border-top: 0;
    }
    .edition-entry[data-entry='wrapper'] {
      grid-column: 38 / 56;
    }
    .edition-entry[data-entry='bar'] {
      grid-column: 57 / 77;
    }
    .edition-entry[data-entry='pieces'] {
      /* V2.15: ends clear of the chapter index at the right edge. */
      grid-column: 79 / 94;
    }
    /* The register mark: a short copper rule rising from the entry into the photograph's
       dark foot, under the object it names. */
    .edition-entry::before {
      content: '';
      position: absolute;
      left: 0;
      bottom: calc(100% - 0.35rem);
      width: 1px;
      height: clamp(2.25rem, 4vw, 3.5rem);
      background: linear-gradient(to top, var(--color-copper), rgb(198 124 72 / 0));
    }
    /* With scripts, the SVG leader draws the same mark and continues it to the object. */
    .edition.drawn .edition-entry::before {
      visibility: hidden;
    }
    .entry-title,
    dl {
      padding-inline-start: 0.9rem;
    }
    .fact {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
    }
    dt {
      font-size: 0.6875rem;
      font-weight: 600;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }
    dl {
      gap: 0.7rem;
      margin-top: 0.9rem;
    }
    dd {
      font-size: clamp(1.15rem, 0.8rem + 0.5vw, 1.45rem);
    }
    .fact:first-child dd {
      font-size: clamp(1.9rem, 0.9rem + 1.7vw, 3rem);
    }
    /* The headline carries no visible term: the entry's title already names the object. */
    .fact:first-child dt {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
  /* Where the shot is narrower than the screen, its sides fall away into the room rather than
     ending on a hard edge. */
  @media (min-width: 64rem) and (min-aspect-ratio: 1672 / 941) {
    .reveal-image {
      mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
    }
  }
  /* V2.18 the credit answers its leader: while an object is sighted, its headline takes the
     leader's copper and the other two credits step back a little (still above 4.5:1), so the
     line, the object and the words read as one. */
  @media (min-width: 64rem) {
    .edition-entry > *,
    .fact:first-child dd {
      transition:
        opacity 420ms cubic-bezier(0.22, 0.8, 0.2, 1),
        color 420ms cubic-bezier(0.22, 0.8, 0.2, 1);
    }
    /* On the entry's contents: the entry itself carries its once-only entrance's inline style. */
    .edition:has(.sighted) .edition-entry:not(.sighted) > * {
      opacity: 0.8;
    }
    .edition-entry.sighted .fact:first-child dd {
      color: var(--color-copper);
    }
  }
  @media (min-width: 64rem) and (prefers-reduced-motion: reduce) {
    .edition-entry > *,
    .fact:first-child dd,
    .edition-sight,
    .leader path,
    .leader circle,
    .leader.on path,
    .leader.on circle {
      transition: none;
    }
  }
  /* Phones: the shot holds at the top of the screen while its three credits pass beneath, so
     the product and what is written about it are on screen together. Native CSS sticky, no
     controls held, no scroll added; tall phones only, like the Tasting eyepiece. */
  @media (max-width: 40rem) and (max-aspect-ratio: 1 / 2) {
    .reveal-plate {
      position: relative;
    }
    .reveal-image {
      position: sticky;
      top: 0;
      z-index: 1;
    }
    .edition {
      position: relative;
      z-index: 0;
    }
  }

  .closing {
    position: relative;
    margin-top: clamp(3rem, 7vw, 6rem);
  }
  .reveal-slate {
    display: grid;
    justify-items: center;
    margin-top: clamp(2.5rem, 6vw, 5rem);
    text-align: center;
  }
  /* The hold, set by the motion runtime on wide, tall screens with motion: one screen holds
     (CSS sticky) through a runway in which the plate is cut and the camera pushes into its
     emboss, which lands as the lockup. The plate and the end card share the screen's one cell.
     Nothing in it is a control, and every moment of the runway changes the picture. */
  :global(.campaign[data-plate='hold']) .closing {
    --plate-runway: 80vh;
    height: calc(100vh + var(--plate-runway));
    margin-top: clamp(1.5rem, 3vw, 3rem);
  }
  /* V2.23 the last frame: when the hold ends the page ends with it. The footer rises over the
     foot of the held screen (by half its own height, measured by the motion runtime as
     --close-tail), so at the end of the page the end card rests centred in the dark above the
     footer instead of being carried up against, or past, the top of the screen. */
  :global(.campaign[data-plate='hold']) .reveal {
    padding-bottom: 0;
  }
  :global(.campaign[data-plate='hold']) .closing {
    margin-bottom: calc(-1 * var(--close-tail, 0px));
  }
  :global(.campaign[data-plate='hold']) .closing-stage {
    position: sticky;
    top: 0;
    display: grid;
    grid-template: 'stage' 100vh / minmax(0, 1fr);
    align-items: center;
    /* The push carries the plate far past the screen's edges. */
    overflow: clip;
  }
  :global(.campaign[data-plate='hold']) .closing-stage > :global(*) {
    grid-area: stage;
  }
  :global(.campaign[data-plate='hold']) .reveal-slate {
    margin-top: 0;
  }
  /* The camera's push is a transform of the finished drawing: one composited layer. */
  :global(.campaign[data-plate='hold']) .closing-stage > :global(.engraving) {
    will-change: transform, opacity;
  }
  /* V2.20: the line completes the card beneath the lockup, as a signature, so the copper KAI
     carries the card and the line no longer competes with it. */
  h2 {
    max-width: 22ch;
    margin-top: clamp(2rem, 4.5vw, 3.75rem);
    font-size: clamp(2.35rem, 1.1rem + 3.4vw, 4.75rem);
    line-height: 1;
    text-wrap: balance;
  }
  /* Words are atoms so the closing line can rise word by word; wrapping is unchanged. */
  .word {
    display: inline-block;
  }
  .reveal-copy {
    display: grid;
    justify-items: center;
    gap: 0.6rem;
    max-width: 100%;
    min-width: 0;
  }
  /* The end card borrows the wrapper's lockup: copper-foil KAI in a light, tracked sans. The
     foil is a fixed gradient; motion only moves its highlight once (see the motion runtime). */
  .reveal-kai {
    font-size: min(clamp(5rem, 9vw, 10.5rem), 26vw);
    font-weight: 400;
    line-height: 1;
    letter-spacing: 0.12em;
    /* Balances the trailing tracking so the word sits optically centred. */
    padding-inline-start: 0.12em;
    color: var(--color-copper);
  }
  /* The resting highlight sits on the K; every stop stays at least 4.6:1 on espresso. */
  @supports ((background-clip: text) or (-webkit-background-clip: text)) {
    .reveal-kai {
      --foil-x: 55%;
      background: linear-gradient(
          100deg,
          #b06a3c 0%,
          var(--color-copper) 28%,
          #f0c8a0 46%,
          var(--color-copper) 62%,
          #b06a3c 100%
        )
        var(--foil-x) 0 / 220% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }
  /* V2.15 engraved to foil: while the motion runtime sets data-engrave, the lockup is cut into
     fine parallel lines at the angle of the bar's own facet engraving, and --ink (0 to 1)
     thickens them until the letters are solid foil. At rest, without scripts and under reduced
     motion the attribute is absent and the lockup is plain foil. */
  .reveal-kai:global([data-engrave]) {
    --period: 0.055em;
    -webkit-mask-image: repeating-linear-gradient(
      var(--engrave-angle, 113deg),
      #000 0 calc(var(--ink, 1) * var(--period)),
      transparent calc(var(--ink, 1) * var(--period)) var(--period)
    );
    mask-image: repeating-linear-gradient(
      var(--engrave-angle, 113deg),
      #000 0 calc(var(--ink, 1) * var(--period)),
      transparent calc(var(--ink, 1) * var(--period)) var(--period)
    );
  }
  .reveal-line {
    max-width: 100%;
    font-size: min(clamp(0.8rem, 0.6rem + 0.5vw, 1.1rem), 4vw);
    font-weight: 600;
    letter-spacing: 0.32em;
    padding-inline-start: 0.32em;
    line-height: 1.5;
    text-transform: uppercase;
    overflow-wrap: anywhere;
  }
  /* Phones and tablets: the shot closes in on the wrapper, bar and broken pieces, which would
     otherwise shrink to a thin strip of the wide source. A media query: the crop depends on
     the screen, not on text size. */
  @media (max-width: 63.99rem) {
    .reveal-image {
      aspect-ratio: 1.3;
    }
  }
  /* Phase 4D: on a screen wider than that crop (a phone or small tablet on its side) the crop
     was capped by the screen's height and stood at the left with an empty band beside it. There
     the whole photograph is shown instead, centred, its sides falling away into the room as on
     the wide screens. */
  @media (max-width: 63.99rem) and (min-aspect-ratio: 13 / 10) {
    .reveal-image {
      aspect-ratio: 1672 / 941;
      width: min(100%, calc(100svh * 1672 / 941));
      margin-inline: auto;
    }
  }
  @media (max-width: 63.99rem) and (min-aspect-ratio: 1672 / 941) {
    .reveal-image {
      mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
    }
  }
  @container (min-width: 30.01rem) {
    .reveal-line {
      white-space: nowrap;
    }
  }
  @container (max-width: 30rem) {
    .reveal-line {
      letter-spacing: 0.16em;
      padding-inline-start: 0.16em;
    }
  }
</style>
