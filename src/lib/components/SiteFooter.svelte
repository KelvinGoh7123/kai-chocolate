<footer class="site-footer frame">
  <div class="footer-brand">
    <span class="footer-kai">KAI</span><span class="footer-chocolate">Chocolate</span>
  </div>
  <div class="footer-bottom">
    <p>A fictional chocolate brand.<br />An independent portfolio concept.</p>
    <nav aria-label="Footer navigation">
      <a href="#signature">Signature</a>
      <a href="#geometry">Geometry</a>
      <a href="#break">The break</a>
      <a href="#liquid">Liquid indulgence</a>
      <a href="#reveal">The reveal</a>
      <a href="#page-top">Back to top ↑</a>
    </nav>
  </div>
</footer>

<style>
  .site-footer {
    padding-block: 4rem 2.5rem;
  }
  /* The end card borrows the wrapper's lockup: copper-foil KAI over widely tracked CHOCOLATE.
     The foil is a fixed gradient; motion only moves its highlight once (see the motion runtime). */
  .footer-brand {
    display: inline-grid;
    justify-items: stretch;
    gap: 0.35rem;
  }
  .footer-kai {
    font-size: min(clamp(6rem, 10.8vw, 12rem), 24vw);
    line-height: 1;
    letter-spacing: 0.12em;
    margin-inline-end: -0.12em;
    color: var(--color-copper);
  }
  /* The resting highlight sits on the K; every stop stays at least 4.6:1 on espresso. */
  @supports ((background-clip: text) or (-webkit-background-clip: text)) {
    .footer-kai {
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
  .footer-chocolate {
    color: var(--color-cream);
    /* Capped by the viewport like KAI above, so the tracked word never overflows at 200% text. */
    font-size: min(clamp(0.8rem, 0.55rem + 0.75vw, 1.35rem), 4.6vw);
    font-weight: 600;
    letter-spacing: 0.62em;
    line-height: 1;
    margin-inline-end: -0.62em;
    text-align: center;
    text-transform: uppercase;
  }
  .footer-bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: end;
    gap: 2.5rem;
    margin-top: 3rem;
  }
  p {
    font-size: 1rem;
    max-width: 32ch;
  }
  nav {
    display: grid;
    grid-template-columns: repeat(3, auto);
    column-gap: 2.5rem;
  }
  nav a {
    min-height: 44px;
    display: flex;
    align-items: center;
    text-decoration: none;
    font-size: 1rem;
  }
  nav a:hover {
    text-decoration: underline;
    text-underline-offset: 0.3em;
  }
  @media (max-width: 700px) {
    .site-footer {
      padding-top: 3rem;
    }
    .footer-bottom {
      flex-direction: column;
      align-items: start;
      margin-top: 2rem;
    }
    nav {
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
      width: 100%;
      column-gap: 1.5rem;
    }
  }
</style>
