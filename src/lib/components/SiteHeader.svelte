<script lang="ts">
  import { resolve } from '$app/paths';
</script>

<header id="page-top" class="site-header frame" tabindex="-1">
  <a class="wordmark" href={resolve('/')} aria-label="KAI Chocolate home"
    ><span>KAI</span><span>Chocolate</span></a
  >
  <!-- The index reads like an edit decision list: each chapter keeps its timecode. -->
  <nav aria-label="Main navigation">
    <a href="#signature"><span class="tc" aria-hidden="true">00:12</span>Signature</a>
    <a href="#geometry"><span class="tc" aria-hidden="true">00:24</span>Geometry</a>
    <a href="#break"><span class="tc" aria-hidden="true">00:36</span>The break</a>
  </nav>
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
  .tc {
    color: var(--color-copper);
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-variant-numeric: tabular-nums;
  }
  nav a:hover,
  .wordmark:hover span:last-child {
    color: var(--color-copper);
  }
  @media (max-width: 600px) {
    .site-header {
      padding-block: 1rem 0.25rem;
    }
    nav {
      width: 100%;
      justify-content: space-between;
      gap: 0 0.75rem;
    }
    nav a {
      gap: 0.35rem;
    }
  }
  @media (max-width: 359px) {
    .tc {
      display: none;
    }
  }
</style>
