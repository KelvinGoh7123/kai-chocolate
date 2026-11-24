<script lang="ts">
  import ProductImage from '../ProductImage.svelte';

  const sensoryNotes = [
    { name: 'Dark Cocoa', description: 'Deep, rich character.' },
    { name: 'Caramel', description: 'Golden sweetness.' },
    { name: 'Roasted Almond', description: 'A satisfying crunch.' },
  ] as const;
</script>

<section id="break" class="perfect-break" aria-labelledby="break-title">
  <div class="break-layout frame">
    <div class="break-copy">
      <h2 id="break-title">The perfect <span>break</span></h2>
      <figure class="break-image">
        <ProductImage image="break" sizes="(max-width: 1023px) 100vw, 70vw" fit="cover" />
      </figure>
      <div class="break-endmatter">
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
  </div>
</section>

<style>
  .perfect-break {
    container-type: inline-size;
  }
  .break-layout {
    display: grid;
    gap: clamp(1.5rem, 3.5vw, 3.5rem);
    padding-block: clamp(2.75rem, 7vw, 7rem);
  }
  .break-copy {
    display: contents;
  }
  h2 {
    font-size: clamp(3rem, 1.65rem + 6.7vw, 10rem);
    line-height: 0.94;
    text-wrap: initial;
  }
  h2 span {
    display: block;
    padding-inline-start: 12%;
  }
  .break-image {
    aspect-ratio: 1.48;
    margin-inline-start: calc(-1 * var(--gutter));
    background: var(--color-espresso);
  }
  .break-endmatter {
    min-width: 0;
    max-width: 36ch;
  }
  .break-description {
    font-family: var(--font-display);
    font-size: clamp(1.65rem, 1.16rem + 1.25vw, 3rem);
    line-height: 1.12;
    text-wrap: pretty;
  }
  .sensory-notes {
    min-width: 0;
    margin-top: 1.5rem;
  }
  .sensory-intro {
    font-size: 1rem;
  }
  .sensory-intro span {
    display: block;
  }
  h3 {
    margin: 0;
    font-size: inherit;
    font-weight: 600;
  }
  .sensory-list {
    display: grid;
    gap: 0.85rem;
    list-style: decimal-leading-zero;
    margin: 1.15rem 0 0;
    padding-inline-start: 1.75rem;
  }
  .sensory-note {
    padding-inline-start: 0.3rem;
  }
  .sensory-note::marker {
    color: var(--color-copper);
    font-size: 1rem;
  }
  dl {
    margin: 0;
  }
  dt {
    font-family: var(--font-display);
    font-size: 1.45rem;
    line-height: 1.2;
  }
  dd {
    margin: 0.2rem 0 0;
    font-size: 1rem;
  }
  @container (min-width: 64rem) {
    .break-layout {
      grid-template-columns: minmax(0, 2.5fr) minmax(15rem, 1fr);
      align-items: start;
    }
    h2 {
      grid-column: 1 / -1;
    }
    h2 span {
      display: inline;
      padding-inline-start: 0.45em;
    }
    .break-image {
      aspect-ratio: 1.42;
    }
  }
</style>
