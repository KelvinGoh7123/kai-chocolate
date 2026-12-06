<script lang="ts">
  import CinematicVideo from './CinematicVideo.svelte';
</script>

<!-- Midnight. A title sequence: the two words of the name bracket the film on a
     diagonal, as the facets on the bar do. On desktop the film is a full-bleed title card and
     each word sits inside it, on the dark masked corner and lower band only, never over the
     product. No chapter number sits beside the film, where it would read as a playback clock. -->
<section id="hero" class="hero" aria-labelledby="hero-title">
  <div class="hero-stage">
    <h1 id="hero-title" class="hero-title">
      <span class="title-line title-midnight"><span class="hero-word">Midnight</span></span><br
      /><span class="title-line title-caramel"><span class="hero-word">Caramel</span></span>
    </h1>
    <div class="hero-top">
      <p class="hero-tagline">Crafted for the Moment.</p>
    </div>
    <div class="hero-media"><CinematicVideo /></div>
    <div class="hero-bottom">
      <p class="hero-description">Dark chocolate, caramel and roasted almond pieces.</p>
      <a class="explore" href="#signature"
        >Discover the details <span class="explore-line" aria-hidden="true"></span><span
          class="kai-arrow"
          data-dir="down"
          aria-hidden="true">&#8595;</span
        ></a
      >
    </div>
  </div>
</section>

<style>
  .hero {
    /* One title line: its row is reserved above and below the film. */
    --title: clamp(3.75rem, 1rem + 7.4vw, 10.5rem);
    --line: calc(var(--title) * 0.92);
    --film-reserve: calc(4.75rem + 2 * var(--line) + 2.5rem);
    --film-rect-w: 100%;
    position: relative;
    overflow-x: clip;
    padding-block: 0.5rem clamp(1.5rem, 3vw, 2.5rem);
    background: radial-gradient(70% 60% at 50% 55%, rgb(97 54 33 / 0.32), transparent 75%);
  }
  .hero-stage {
    display: grid;
    grid-template-columns: minmax(
      0,
      min(100%, max(36rem, calc((100svh - var(--film-reserve)) * 1.77273)))
    );
    grid-template-rows: var(--line) auto minmax(var(--line), auto);
    justify-content: center;
    padding-inline: var(--gutter);
  }
  /* The heading spans all three rows; each word owns one reserved row. Pointer events pass
     through to the film controls, which the words never cover. */
  .hero-title {
    grid-area: 1 / 1 / 4 / 2;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    pointer-events: none;
    font-size: var(--title);
    line-height: 0.86;
    letter-spacing: -0.03em;
    white-space: nowrap;
  }
  .hero-title br {
    display: none;
  }
  .title-line {
    display: block;
    padding-bottom: 0.06em;
  }
  /* The scroll departure moves the inner word, never the line the CSS opening animates. */
  .hero-word {
    display: inline-block;
  }
  .title-midnight {
    align-self: flex-start;
    margin-inline-start: -0.04em;
  }
  .title-caramel {
    align-self: flex-end;
    color: var(--color-copper);
  }
  .hero-top {
    grid-area: 1 / 1;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-end;
    gap: 0.35rem;
    padding-bottom: 0.9rem;
    text-align: end;
  }
  .hero-tagline {
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 1rem + 1.1vw, 2.4rem);
    line-height: 1.05;
  }
  .hero-media {
    grid-area: 2 / 1;
    position: relative;
  }
  .hero-bottom {
    grid-area: 3 / 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    max-width: 55%;
    padding-top: 1.1rem;
  }
  .hero-description {
    max-width: 30ch;
    font-size: 1rem;
    color: rgb(245 230 211 / 0.86);
  }
  .explore {
    pointer-events: auto;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    align-items: center;
    min-height: 44px;
    font-size: 0.875rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    text-decoration: none;
  }
  .explore span {
    color: var(--color-copper);
  }
  .explore-line {
    width: clamp(2.5rem, 5vw, 5rem);
    height: 1px;
    background: currentColor;
    transform-origin: left;
    transition: transform 420ms cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  .explore:hover .explore-line,
  .explore:focus-visible .explore-line {
    transform: scaleX(1.35);
  }
  .explore:hover {
    color: var(--color-copper);
  }
  /* Desktop: a full-bleed title card. The frame is as wide as the screen allows with the whole
     picture, its masked lower band included, on the first screen: edge to edge on 16:10 and
     taller screens, and as wide as the height permits on wider ones. Every word sits inside the
     frame, on its two dark masked zones only: the name and tagline in the top-left corner the
     overlay darkens, the copper word and the call to action in the solid lower band. All type is
     sized from the frame's own width (cqw), so it keeps to those zones at every size. */
  /* Phase 4C: the frame may use the header's height. Where the screen has no room above the
     whole picture (16:9 and wider) it fills the screen's height and the header floats over its
     top edge; where it has (16:10, 4:3) the header keeps that room, as before. The picture is
     never cropped. The words keep their Phase 4B size and margin (the size of a frame beneath
     the header), so a larger picture never brings the product under them, and where the frame
     is narrower than the screen its sides feather into the espresso. */
  /* Phase 4D: a phone or small tablet turned on its side (640 to 1023 px wide, at most 500 px
     tall) is already a film-shaped screen, so it opens on the same title card instead of the
     portrait stack, which left the film below the fold. */
  @media (min-width: 1024px), (min-width: 640px) and (max-width: 1023px) and (max-height: 500px) {
    .hero {
      container-type: inline-size;
      padding-block: 0;
    }
    .hero-stage {
      /* The header's height: measured (it may wrap with enlarged text), else one line. */
      --head: var(--site-header-height, 4.75rem);
      /* The header's share of the screen the picture does not need (0 on 16:9 and wider). */
      --pad: min(var(--head), max(0px, 100svh - min(100cqw, 100svh * 1.77273) / 1.77273));
      /* The Phase 4B title size: 7.4% of a frame that stands beneath the header. */
      --title-size: min(7.4cqw, calc((100svh - 5.25rem) * 1.77273 * 0.074));
      /* Clear of the floating header, or 1.6% of the frame where the header has its room. */
      --title-top: max(1.6cqw, calc(var(--head) - var(--pad) + 0.5cqw));
      container-type: inline-size;
      display: grid;
      grid-template: minmax(0, auto) auto / minmax(0, 1fr);
      width: min(100%, calc(100svh * 1.77273));
      margin-inline: auto;
      padding: var(--pad) 0 0;
      /* Where the header's wordmark and navigation start and end, measured from the frame's
         own edge, so the words share the page's editorial margin when the frame allows. */
      --inset: clamp(
        3.2cqw,
        calc(max(0px, (100vw - var(--content-width)) / 2) + var(--gutter) - (100vw - 100cqw) / 2),
        6cqw
      );
    }
    .hero-stage > * {
      grid-area: 1 / 1;
    }
    .hero-title {
      font-size: var(--title-size);
      padding: var(--title-top) var(--inset) 1.15cqw;
    }
    .title-caramel {
      margin-inline-end: -0.02em;
    }
    /* Phase 4D: a soft halo of the espresso around the letters of "Midnight" only, so they keep
       their edge where the rising wrapper's lit rim passes beneath them (about 17 s into the
       film). Light is only taken away, close to the glyphs; no box, and over the film's dark
       corner, where the word usually stands, it cannot be seen. */
    .title-midnight .hero-word {
      text-shadow:
        0 0 0.08em rgb(22 10 7 / 0.5),
        0 0 0.25em rgb(22 10 7 / 0.35);
    }
    .hero-top {
      z-index: 2;
      align-self: start;
      justify-self: start;
      align-items: flex-start;
      padding: calc(var(--title-top) + var(--title-size) * 0.86 + 0.9cqw) 0 0
        calc(var(--inset) + 0.2cqw);
      text-align: start;
      pointer-events: none;
    }
    .hero-tagline {
      font-size: max(1.25rem, 2.1cqw);
    }
    /* The credits start at the top of the solid band (88% of the frame) and run downward, so
       enlarged text extends below the film instead of rising over the product. */
    .hero-bottom {
      grid-area: 2 / 1;
      z-index: 2;
      align-self: start;
      justify-self: start;
      max-width: 55%;
      gap: 0.1rem;
      margin-top: -6.4cqw;
      padding: 0 0 0.5rem var(--inset);
    }
    .hero-description {
      max-width: none;
      font-size: max(0.9375rem, 1.05cqw);
    }
    /* The copper word takes the credit position in the lower band, so the small in-film
       signature steps aside; the band that masks the frame stays exactly as it is. */
    .hero-media :global(.film-signature) {
      visibility: hidden;
    }
    /* The scrim the floating header stands on: light taken away from the film's top edge only,
       never painted onto it. Where the header has its own room it softens the frame's top edge. */
    .hero-media::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      background: linear-gradient(
        to bottom,
        rgb(22 10 7 / 0.86) 0,
        rgb(22 10 7 / 0.4) calc(var(--head) - var(--pad) + 2.2rem),
        transparent calc(var(--head) - var(--pad) + 5.5rem)
      );
    }
    /* Where the frame stops short of the screen (ultrawide), its sides feather into the
       espresso instead of ending on a hard edge; full-width frames keep their edges. */
    .hero-media :global(.film-rectangle) {
      --feather: clamp(0px, (100vw - 100cqw - 24px) * 0.6, 7%);
      mask-image: linear-gradient(
        to right,
        transparent 0,
        #000 var(--feather),
        #000 calc(100% - var(--feather)),
        transparent 100%
      );
    }
    /* The film control stands below the floating header, on the card's right margin. */
    .hero-media :global(.playback) {
      top: max(0.75rem, calc(var(--head) - var(--pad) + 0.5rem));
      right: var(--inset);
      z-index: 4;
    }
  }
  /* Phase 4E: without scripts the header's height cannot be measured, so where enlarged text
     could wrap it (the landscape band at any text size, wider screens once 64em no longer fit)
     it stands in the page's flow above the card (SiteHeader) and the card reserves nothing. */
  @media (scripting: none) and (max-width: 63.99em) {
    .hero-stage {
      --head: 0px;
    }
  }
  /* Phase 4D: the phone's own gutter on a short landscape screen, shared with the header. */
  @media (min-width: 640px) and (max-width: 1023px) and (max-height: 500px) {
    .hero-stage {
      --gutter: 1.25rem;
    }
  }
  /* Below desktop the credits follow the film, so the words above and below it own their
     rows outright, also with enlarged text. The film runs edge to edge on tablets as on
     phones; only the words keep the page gutter. */
  @media (max-width: 639px), (max-width: 1023px) and (min-height: 501px) {
    .hero-stage {
      grid-template-rows: var(--line) auto var(--line) auto auto;
      padding-inline: 0;
    }
    .hero-title,
    .hero-tagline,
    .hero-bottom {
      padding-inline: var(--gutter);
    }
    .hero-top {
      display: contents;
    }
    .hero-tagline {
      grid-area: 4 / 1;
      justify-self: start;
      padding-top: 1.5rem;
      text-align: start;
    }
    .hero-bottom {
      grid-area: 5 / 1;
      max-width: none;
      padding-top: 0.6rem;
    }
  }
  /* Phones: the film runs edge to edge between the two words. */
  @media (max-width: 639px), (max-width: 700px) and (min-height: 501px) {
    .hero {
      --title: min(23.5vw, 7rem);
      --line: calc(var(--title) * 0.9);
      padding-top: 0.25rem;
    }
    .hero-stage {
      grid-template-columns: minmax(0, 1fr);
    }
    .explore {
      width: 100%;
    }
    .explore-line {
      flex: 1 1 auto;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .explore-line {
      transition: none;
    }
  }
  /* The opening title sequence starts with the first paint of the page, not when scripts
     arrive: the two words rise out of their own line once and the credits settle after them.
     It needs no JavaScript, so a slow, blocked or failed script can never hide the name or
     show it twice; every keyframe ends on the resting layout. */
  @media (prefers-reduced-motion: no-preference) {
    .title-line {
      animation: title-rise 1s cubic-bezier(0.22, 0.8, 0.2, 1) backwards;
    }
    .title-caramel {
      animation-delay: 180ms;
    }
    .hero-tagline,
    .hero-description,
    .explore {
      animation: credit-settle 600ms cubic-bezier(0.33, 0.7, 0.3, 1) 350ms backwards;
    }
    .hero-description {
      animation-delay: 390ms;
    }
    .explore {
      animation-delay: 430ms;
    }
  }
  @keyframes title-rise {
    /* The window reaches past the line box, so glyphs that overhang it are never cut and
       nothing changes when the animation lets go of the element. */
    from {
      clip-path: inset(-25% -5% 125% -5%);
      transform: translateY(clamp(1.125rem, 2.5vw, 2.25rem));
    }
    to {
      clip-path: inset(-25% -5% -25% -5%);
      transform: none;
    }
  }
  @keyframes credit-settle {
    from {
      opacity: 0.7;
      transform: translateY(0.5rem);
    }
  }
</style>
