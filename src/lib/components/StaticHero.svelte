<script lang="ts">
  import CinematicVideo from './CinematicVideo.svelte';
</script>

<section id="hero" class="hero" aria-labelledby="hero-title">
  <div class="hero-media"><CinematicVideo /></div>
  <div class="hero-content frame">
    <div class="hero-copy">
      <h1 id="hero-title">Midnight<br />Caramel</h1>
      <div class="hero-message">
        <p class="hero-tagline">Crafted for the Moment.</p>
        <p class="hero-description">
          Dark chocolate, caramel<br class="desktop-break" /> and roasted almond pieces.
        </p>
      </div>
    </div>
    <a class="explore" href="#signature"
      >Discover the details <span aria-hidden="true">&#8595;</span></a
    >
  </div>
</section>

<style>
  .hero {
    position: relative;
    min-height: calc(100svh - 6.25rem);
    display: grid;
    isolation: isolate;
  }
  .hero-media {
    position: absolute;
    inset: 0;
    z-index: auto;
  }
  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      90deg,
      rgb(22 10 7 / 0.88),
      rgb(22 10 7 / 0.45) 35%,
      transparent 60%
    );
    pointer-events: none;
  }
  .hero-content {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    padding-block: 4rem 2.25rem;
  }
  .hero-copy {
    max-width: 43%;
  }
  h1 {
    font-size: clamp(4.5rem, 6.5vw, 7rem);
    line-height: 0.9;
    letter-spacing: -0.035em;
  }
  .hero-tagline {
    font-size: clamp(1.125rem, 1.5vw, 1.5rem);
    margin-top: 2.5rem;
  }
  .hero-description {
    max-width: 25ch;
    margin-top: 1rem;
    font-size: 1.125rem;
  }
  .explore {
    pointer-events: auto;
    display: flex;
    gap: 1.5rem;
    align-items: center;
    min-height: 44px;
    margin-top: 3rem;
    font-size: 1rem;
    text-decoration: none;
  }
  .explore span {
    color: var(--color-copper);
  }
  .explore:hover {
    text-decoration: underline;
    text-underline-offset: 0.35em;
  }
  @media (max-width: 1000px) {
    .hero {
      display: flex;
      flex-direction: column;
      min-height: calc(100svh - 8rem);
    }
    .hero::before {
      display: none;
    }
    .hero-content {
      display: contents;
    }
    .hero-copy {
      pointer-events: auto;
      order: 0;
      max-width: none;
      padding: 2.5rem var(--gutter) 1rem;
    }
    .hero-tagline {
      margin-top: 1.75rem;
    }
    .hero-description {
      max-width: none;
      margin-top: 0.65rem;
    }
    .desktop-break {
      display: none;
    }
    .hero-media {
      position: relative;
      order: 1;
      z-index: 0;
      margin-top: 0.75rem;
      width: 100%;
      aspect-ratio: 1248 / 704;
      padding-bottom: 3.5rem;
      box-sizing: content-box;
    }
    .explore {
      order: 2;
      margin: 0.5rem var(--gutter) 1.25rem;
      justify-content: space-between;
    }
  }
  @media (min-width: 701px) and (max-width: 1000px) {
    .hero-copy {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 2rem;
      padding-block: 2rem 1rem;
    }
    h1,
    .hero-message {
      flex: 1 1 16rem;
    }
    .hero-tagline {
      margin: 0;
    }
    .hero-description {
      margin-top: 0.5rem;
      max-width: 25ch;
    }
  }
</style>
