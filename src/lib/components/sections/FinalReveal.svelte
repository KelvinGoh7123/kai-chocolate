<script lang="ts">
  import { onMount } from 'svelte';
  import ProductImage from '../ProductImage.svelte';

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

  // The object a reader is pointing at (wide screens with a fine pointer). A light falls on it
  // and a copper hairline climbs from its entry into the photograph. Decoration only: every
  // fact is always printed in the list, so nothing is hidden behind the pointer.
  let enhanced = $state(false);
  let sighted = $state<number | null>(null);
  const sight = $derived(sighted === null ? null : edition[sighted]!);
  onMount(() => {
    enhanced = matchMedia('(hover: hover) and (pointer: fine)').matches;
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
  <div class="reveal-plate">
    <figure class="reveal-image shot">
      <ProductImage image="master" sizes="(max-width: 1023px) 135vw, 100vw" fit="cover" />
      {#if enhanced}
        <span
          class="edition-sight"
          class:on={sight !== null}
          style:--sx={(sight?.x ?? 50) + '%'}
          style:--sy={(sight?.y ?? 50) + '%'}
          aria-hidden="true"
        ></span>
      {/if}
    </figure>
    <div class="edition" role="group" aria-labelledby="edition-title">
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
  <div class="reveal-slate frame">
    <h2 id="reveal-title">
      <span class="word">Crafted</span> <span class="word">for</span>
      <span class="word">the</span> <span class="word">Moment.</span>
    </h2>
    <p class="reveal-copy">
      <span class="reveal-kai">KAI</span>
      <span class="reveal-line">Chocolate &#8212; Midnight Caramel</span>
    </p>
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
  /* V2.14 the sighting: the room dims around the object being read about, and a copper
     hairline climbs from the bottom of the frame to it. It only takes light away; transparent
     and empty at rest. */
  .edition-sight {
    position: absolute;
    inset: 0;
    z-index: 2;
    opacity: 0;
    pointer-events: none;
    background: rgb(10 5 3 / 0.52);
    mask-image: radial-gradient(
      ellipse 15% 34% at var(--sx) var(--sy),
      transparent 0 50%,
      #000 100%
    );
    transition: opacity 420ms ease-out;
  }
  .edition-sight::after {
    content: '';
    position: absolute;
    left: var(--sx);
    bottom: 0;
    width: 1px;
    height: calc(100% - var(--sy) - 9%);
    background: linear-gradient(to top, #e8a06a, rgb(232 160 106 / 0.2));
    transform-origin: bottom;
    scale: 1 0;
    transition: scale 520ms cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  .edition-sight.on {
    opacity: 1;
  }
  .edition-sight.on::after {
    scale: 1 1;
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
  /* Wide screens: each entry stands beneath its object. The entry's copper register mark sits
     exactly under the object's centre (--ex, in percent of the screen), so the photograph and
     its credits are read as one composition. */
  @media (min-width: 64rem) {
    .edition {
      grid-template-columns: repeat(100, minmax(0, 1fr));
      column-gap: 0;
      width: 100%;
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
      transition: height 420ms cubic-bezier(0.22, 0.8, 0.2, 1);
    }
    .edition-entry.sighted::before {
      height: clamp(3rem, 5.5vw, 4.75rem);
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
  @media (min-width: 64rem) and (prefers-reduced-motion: reduce) {
    .edition-sight,
    .edition-sight::after,
    .edition-entry::before {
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

  .reveal-slate {
    display: grid;
    justify-items: center;
    margin-top: clamp(3.5rem, 7vw, 6.5rem);
    text-align: center;
  }
  h2 {
    max-width: 14ch;
    font-size: clamp(2.85rem, 1.25rem + 5.2vw, 8rem);
    line-height: 0.95;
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
    margin-top: clamp(2.5rem, 5vw, 4.5rem);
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
