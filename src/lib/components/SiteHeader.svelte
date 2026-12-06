<script lang="ts">
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import SoundControl from './SoundControl.svelte';

  let header: HTMLElement;

  // Phase 4D: the opening title card reserves the header's real height, so a header that wraps
  // (enlarged text) never stands over "Midnight". Without scripts the card assumes one line.
  onMount(() => {
    const root = document.documentElement;
    const observer = new ResizeObserver(() =>
      root.style.setProperty('--site-header-height', `${Math.ceil(header.offsetHeight)}px`),
    );
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--site-header-height');
    };
  });
</script>

<header id="page-top" class="site-header frame" tabindex="-1" bind:this={header}>
  <a class="wordmark" href={resolve('/')} aria-label="KAI Chocolate home"
    ><span>KAI</span><span>Chocolate</span></a
  >
  <!-- Clean chapter names: the chapter numbers stay with the chapter headings, not the index. -->
  <nav aria-label="Main navigation">
    <a class="kai-line" href="#signature">Signature</a>
    <a class="kai-line" href="#geometry">Geometry</a>
    <a class="kai-line" href="#break">The break</a>
  </nav>
  <!-- V2.16 The Sound of Midnight: off until the visitor turns it on. -->
  <SoundControl />
</header>

<style>
  .site-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem 2rem;
    padding-block: 1rem;
    background: var(--color-espresso);
  }
  .wordmark {
    display: flex;
    flex-wrap: wrap;
    max-width: 100%;
    align-items: baseline;
    gap: 0.7rem;
    /* Phase 4E: a 44 px tall touch area around the 37 px lockup, without moving it. */
    padding-block: 0.25rem;
    margin-block: -0.25rem;
    text-decoration: none;
    white-space: nowrap;
  }
  .wordmark span:first-child {
    /* The wrapper sets KAI in a light, widely spaced sans; Manrope at 400 carries that. */
    font-size: 2.2rem;
    line-height: 1;
    letter-spacing: 0.12em;
    margin-inline-end: -0.12em;
    color: var(--color-copper);
  }
  .wordmark span:last-child {
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.3em;
    text-transform: uppercase;
  }
  nav {
    display: flex;
    flex-wrap: wrap;
    min-width: 0;
    margin-inline-start: auto;
    gap: 0 clamp(1.25rem, 3.5vw, 3.5rem);
  }
  nav a {
    display: inline-flex;
    align-items: baseline;
    gap: 0.55rem;
    min-height: 44px;
    padding-top: 0.7rem;
    text-decoration: none;
    font-size: 0.9375rem;
  }
  nav a:hover,
  .wordmark:hover span:last-child {
    color: var(--color-copper);
  }
  /* Part of the opening title sequence (see StaticHero): it settles from the first paint, so
     it never dims again when scripts arrive. */
  @media (prefers-reduced-motion: no-preference) {
    .wordmark,
    nav a {
      animation: credit-settle 600ms cubic-bezier(0.33, 0.7, 0.3, 1) 350ms backwards;
    }
  }
  @keyframes credit-settle {
    from {
      opacity: 0.7;
      transform: translateY(0.5rem);
    }
  }
  /* Phase 4C: on desktop the header belongs to the opening title card. It floats over the
     film's top edge where the screen has no room above the picture (16:9 and wider) and keeps
     the room where there is (16:10, 4:3); its margins are the card's own (StaticHero), so the
     wordmark stands over "Midnight" and the sound control over the film control and "Caramel".
     The hero's scrim carries it over the picture. */
  @media (min-width: 1024px), (min-width: 640px) and (max-width: 1023px) and (max-height: 500px) {
    .site-header {
      --fw: min(100vw, 100svh * 1.77273);
      --card-inset: clamp(
        calc(var(--fw) * 0.032),
        calc(
          max(0px, (100vw - var(--content-width)) / 2) + var(--gutter) - (100vw - var(--fw)) / 2
        ),
        calc(var(--fw) * 0.06)
      );
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      z-index: 6;
      width: 100%;
      margin: 0;
      padding-inline: calc((100vw - var(--fw)) / 2 + var(--card-inset));
      background: transparent;
    }
  }
  /* Phase 4D: on a phone or small tablet turned on its side the title card's margins leave about
     600 px, so the header takes the phone's own gutter and its gaps close to 1rem to keep it on
     one line above the film (the title card takes the same gutter, so the two stay aligned). */
  @media (min-width: 640px) and (max-width: 1023px) and (max-height: 500px) {
    .site-header {
      --gutter: 1.25rem;
      column-gap: 1rem;
    }
    nav {
      column-gap: 1rem;
    }
  }
  @media (max-width: 600px) {
    .site-header {
      padding-block: 1rem 0.25rem;
      column-gap: 0.75rem;
    }
    nav {
      order: 1;
      width: 100%;
      justify-content: space-between;
      gap: 0 0.75rem;
    }
    nav a {
      gap: 0.35rem;
    }
  }
  /* Phase 4E: without scripts nothing measures the header, and enlarged text wraps it onto two or
     three lines over "Midnight" (from 20 px text on a phone on its side, from 24 px at 1024 wide,
     from 32 px at 1366). Where that can happen (in the landscape band, or below 64em of
     the reader's own text size) it stays in the page's flow, on espresso, above the title card.
     With scripts, and on wider screens, it keeps floating over the film. */
  @media (scripting: none) and (max-width: 63.99em) {
    .site-header {
      position: static;
      background: var(--color-espresso);
    }
  }
</style>
