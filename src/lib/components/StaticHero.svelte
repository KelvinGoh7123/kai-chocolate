<script lang="ts">
  import CinematicVideo from './CinematicVideo.svelte';
</script>

<!-- 00:00 — Midnight. A title sequence: the two words of the name bracket the film on a
     diagonal, as the facets on the bar do. On desktop the film is the stage and each word
     rests on its edge, over the dark masked margins only, never over the product. No timecode
     sits beside the film, where it would read as a playback clock. -->
<section id="hero" class="hero" aria-labelledby="hero-title">
  <div class="hero-stage">
    <h1 id="hero-title" class="hero-title">
      <span class="title-line title-midnight">Midnight</span><br /><span
        class="title-line title-caramel">Caramel</span
      >
    </h1>
    <div class="hero-top">
      <p class="hero-tagline">Crafted for the Moment.</p>
    </div>
    <div class="hero-media"><CinematicVideo /></div>
    <div class="hero-bottom">
      <p class="hero-description">Dark chocolate, caramel and roasted almond pieces.</p>
      <a class="explore" href="#signature"
        >Discover the details <span class="explore-line" aria-hidden="true"></span><span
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
  /* Desktop: the film is the stage. Each word overhangs the frame edge by a share of its line,
     into the dark masked corner above and the dark lower band below, so the film can grow by
     the height the words no longer reserve. The heading is a subgrid of the stage rows. */
  @media (min-width: 1024px) {
    .hero {
      --overhang: calc(var(--line) * 0.38);
      --edge: calc(var(--line) - var(--overhang));
      --credits: 5.75rem;
      --film-reserve: calc(
        4.75rem + max(var(--edge), 3.25rem) + max(var(--edge), var(--credits)) + 1.75rem
      );
      padding-bottom: 1.25rem;
    }
    .hero-stage {
      grid-template-columns: minmax(
        0,
        min(100%, 92rem, max(40rem, calc((100svh - var(--film-reserve)) * 1.77273)))
      );
      grid-template-rows: max(var(--edge), 3.25rem) auto minmax(var(--edge), auto);
    }
    .hero-title {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: subgrid;
      justify-content: stretch;
    }
    .title-midnight {
      grid-row: 1;
      align-self: end;
      justify-self: start;
      margin-bottom: calc(-1 * var(--overhang));
    }
    .title-caramel {
      grid-row: 3;
      align-self: start;
      justify-self: end;
      margin-top: calc(-1 * var(--overhang));
    }
    .hero-top {
      padding-bottom: 0.75rem;
    }
    .hero-bottom {
      gap: 0.25rem;
      padding-top: 0.85rem;
    }
    .hero-description {
      max-width: none;
    }
    /* The copper word takes the credit position in the lower band, so the small in-film
       signature steps aside; the band that masks the frame stays exactly as it is. */
    .hero-media :global(.film-signature) {
      visibility: hidden;
    }
  }
  /* Below desktop the credits follow the film, so the words above and below it own their
     rows outright, also with enlarged text. */
  @media (max-width: 1023px) {
    .hero-stage {
      grid-template-rows: var(--line) auto var(--line) auto auto;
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
  @media (max-width: 700px) {
    .hero {
      --title: min(23.5vw, 7rem);
      --line: calc(var(--title) * 0.9);
      padding-top: 0.25rem;
    }
    .hero-stage {
      grid-template-columns: minmax(0, 1fr);
      padding-inline: 0;
    }
    .hero-title,
    .hero-tagline,
    .hero-bottom {
      padding-inline: var(--gutter);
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
</style>
