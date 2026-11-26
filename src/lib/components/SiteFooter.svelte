<!-- The functional footer: a separate cocoa band, small type, after the end slate. -->
<footer class="site-footer">
  <div class="footer-inner frame">
    <p>A fictional chocolate brand.<br />An independent portfolio concept.</p>
    <nav aria-label="Footer navigation">
      <a href="#signature"><span class="tc" aria-hidden="true">00:12</span>Signature</a>
      <a href="#geometry"><span class="tc" aria-hidden="true">00:24</span>Geometry</a>
      <a href="#break"><span class="tc" aria-hidden="true">00:36</span>The break</a>
      <a href="#liquid"><span class="tc" aria-hidden="true">00:48</span>Liquid indulgence</a>
      <a href="#reveal"><span class="tc" aria-hidden="true">01:00</span>The reveal</a>
      <a href="#page-top">Back to top ↑</a>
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
    grid-template-columns: repeat(3, minmax(0, auto));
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
  .tc {
    font-family: var(--font-display);
    font-size: 1.05rem;
    color: #f0c8a0;
  }
  nav a:hover {
    text-decoration: underline;
    text-underline-offset: 0.3em;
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
