<!-- The functional footer: a separate cocoa band, small type, after the end slate. -->
<footer class="site-footer">
  <div class="footer-inner frame">
    <p>A fictional chocolate brand.<br />An independent portfolio concept.</p>
    <nav aria-label="Footer navigation">
      <a class="kai-line" href="#signature">Signature</a>
      <a class="kai-line" href="#philosophy">Philosophy</a>
      <a class="kai-line" href="#geometry">Geometry</a>
      <a class="kai-line" href="#break">The break</a>
      <a class="kai-line" href="#contrast">The art of contrast</a>
      <a class="kai-line" href="#liquid">Liquid indulgence</a>
      <a class="kai-line" href="#ritual">The ritual</a>
      <a class="kai-line" href="#reveal">The reveal</a>
      <a class="kai-line" href="#page-top"
        >Back to top <span class="kai-arrow" data-dir="up" aria-hidden="true">↑</span></a
      >
    </nav>
  </div>
</footer>

<style>
  .site-footer {
    background: var(--color-cocoa);
    color: var(--color-cream);
  }
  .footer-inner {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: start;
    gap: 1.5rem 3rem;
    padding-block: 2.25rem 2rem;
  }
  p {
    font-size: 0.9375rem;
    max-width: 32ch;
  }
  nav {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, auto));
    min-width: 0;
    column-gap: 2.5rem;
  }
  nav a {
    min-height: 44px;
    display: flex;
    align-items: center;
    gap: 0.55rem;
    text-decoration: none;
    font-size: 0.9375rem;
  }
  nav a {
    --line-y: 0.55rem;
    width: fit-content;
  }
  @media (max-width: 700px) {
    .footer-inner {
      flex-direction: column;
    }
    nav {
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 9.5rem), 1fr));
      width: 100%;
      column-gap: 1.5rem;
    }
  }
</style>
