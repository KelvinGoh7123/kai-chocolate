<script lang="ts">
  import { resolve } from '$app/paths';
</script>

<header id="page-top" class="site-header frame" tabindex="-1">
  <a class="wordmark" href={resolve('/')} aria-label="KAI Chocolate home"
    ><span>KAI</span><span>Chocolate</span></a
  >
  <nav aria-label="Main navigation">
    <a href="#signature">Signature</a>
    <a href="#geometry">Geometry</a>
    <a href="#break">The break</a>
  </nav>
</header>

<style>
  .site-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 2rem;
    padding-block: 1.5rem;
    background: var(--color-espresso);
  }
  .wordmark {
    display: flex;
    flex-wrap: wrap;
    max-width: 100%;
    align-items: baseline;
    gap: 0.8rem;
    text-decoration: none;
    white-space: nowrap;
  }
  .wordmark span:first-child {
    font-size: 2.6rem;
    line-height: 1;
    letter-spacing: 0.08em;
    font-weight: 400;
  }
  .wordmark span:last-child {
    font-size: 1rem;
  }
  nav {
    display: flex;
    flex-wrap: wrap;
    gap: clamp(1.25rem, 3.5vw, 4rem);
  }
  nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-decoration: none;
    font-size: 1rem;
  }
  a:hover {
    color: var(--color-copper);
  }
  @media (max-width: 600px) {
    .site-header {
      flex-wrap: wrap;
      padding-block: 1.25rem 0.5rem;
      gap: 0.75rem;
    }
    nav {
      width: 100%;
      justify-content: space-between;
      gap: 0.75rem;
    }
  }
</style>
