<script lang="ts">
  import { resolve } from '$app/paths';
  import SoundControl from './SoundControl.svelte';
</script>

<header id="page-top" class="site-header frame" tabindex="-1">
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
</style>
