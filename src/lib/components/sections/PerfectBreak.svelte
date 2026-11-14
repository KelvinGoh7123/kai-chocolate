<script lang="ts">
  import ProductImage from '../ProductImage.svelte';

  const sensoryNotes = [
    { name: 'Dark Cocoa', description: 'Deep, rich character.' },
    { name: 'Caramel', description: 'Golden sweetness.' },
    { name: 'Roasted Almond', description: 'A satisfying crunch.' },
  ] as const;
</script>

<section id="break" class="perfect-break" aria-labelledby="break-title">
  <div class="break-layout">
    <div class="break-copy">
      <h2 id="break-title">The perfect break</h2>
      <div class="break-endmatter frame">
        <p class="break-description">
          A delicate snap. A ribbon of golden caramel. The crunch of roasted almonds.
        </p>
        <div class="sensory-notes">
          <div class="sensory-intro">
            <h3 id="sensory-title">Sensory notes</h3>
            <span>An imagined tasting profile.</span>
          </div>
          <ol class="sensory-list" aria-labelledby="sensory-title">
            {#each sensoryNotes as note (note.name)}
              <li class="sensory-note">
                <dl>
                  <dt>{note.name}</dt>
                  <dd>{note.description}</dd>
                </dl>
              </li>
            {/each}
          </ol>
        </div>
      </div>
    </div>
    <figure class="break-image"><ProductImage image="break" sizes="100vw" /></figure>
  </div>
</section>

<style>
  .perfect-break {
    container-type: inline-size;
    padding-bottom: var(--chapter-space);
  }
  .break-layout {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  .break-copy {
    display: contents;
  }
  h2 {
    grid-row: 1;
    max-width: 12ch;
    margin: 0 var(--gutter) 1.5rem;
  }
  .break-image {
    grid-row: 2;
  }
  .break-endmatter {
    grid-row: 3;
    display: flex;
    flex-wrap: wrap;
    gap: clamp(2rem, 4vw, 4rem);
    padding-top: 1.75rem;
  }
  .break-description {
    flex: 1 1 18rem;
    max-width: 32ch;
  }
  .sensory-notes {
    flex: 2 1 34rem;
    min-width: 0;
    container-type: inline-size;
  }
  .sensory-intro {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.5rem 1rem;
    font-size: 1rem;
  }
  h3 {
    margin: 0;
    font-size: inherit;
    font-weight: 600;
  }
  .sensory-list {
    display: grid;
    gap: 1rem;
    list-style: decimal-leading-zero;
    margin: 1.25rem 0 0;
    padding-inline-start: 2rem;
  }
  .sensory-note {
    padding-inline-start: 0.25rem;
  }
  .sensory-note::marker {
    color: var(--color-copper);
    font-size: 1rem;
  }
  dl {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    margin: 0;
  }
  dt {
    flex: 1 1 6.5rem;
    font-family: var(--font-display);
    font-size: 1.25rem;
    line-height: 1.2;
  }
  dd {
    flex: 1.2 1 9rem;
    margin: 0;
    font-size: 1rem;
  }
  @container (min-width: 32rem) {
    .sensory-list {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      column-gap: 2.5rem;
    }
    dl {
      display: block;
    }
    dt {
      font-size: 1.5rem;
    }
    dd {
      margin-top: 0.5rem;
    }
  }
  @container (min-width: 68rem) {
    h2 {
      position: absolute;
      z-index: 1;
      top: 3cqi;
      left: var(--gutter);
      margin: 0;
      max-width: 9ch;
      font-size: clamp(3.5rem, 7.5cqi, 9rem);
    }
    .break-layout::before {
      content: '';
      position: absolute;
      z-index: 1;
      inset: 0 auto auto 0;
      width: 48%;
      aspect-ratio: 1.9;
      background: radial-gradient(ellipse 100% 100% at 0 0, rgb(22 10 7 / 0.85), transparent 90%);
      pointer-events: none;
    }
  }
</style>
