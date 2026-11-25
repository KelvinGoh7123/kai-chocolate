<footer class="site-footer frame">
  <div class="footer-brand"><span class="footer-kai">KAI</span><span>Chocolate</span></div>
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
  .footer-brand {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 1.5rem;
  }
  .footer-kai {
    font-size: min(clamp(6rem, 10.8vw, 12rem), 24vw);
    line-height: 1;
    letter-spacing: 0.04em;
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
