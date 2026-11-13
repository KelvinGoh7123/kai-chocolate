<!-- Separate presentation layer. Authorization is user-reported; publication review remains open. -->
<div class="cinematic-overlay" aria-hidden="true">
  <span class="film-signature">KAI <span>Chocolate</span></span>
</div>

<style>
  .cinematic-overlay {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      radial-gradient(ellipse 30% 32% at 0 0, #160a07 0%, #160a07 16%, transparent 100%),
      linear-gradient(to top, #160a07 0%, #160a07 10%, rgb(22 10 7 / 0.94) 12%, transparent 23%);
  }
  .film-signature {
    position: absolute;
    right: var(--gutter);
    bottom: 2%;
    display: flex;
    align-items: baseline;
    gap: 0.6em;
    color: var(--color-cream);
    font-size: clamp(1rem, 1.35vw, 1.3rem);
    letter-spacing: 0.04em;
  }
  .film-signature span {
    font-size: 0.875em;
    letter-spacing: 0.07em;
  }
</style>
