<script lang="ts">
  import { onMount } from 'svelte';
  import ProductImage from '../ProductImage.svelte';

  const sensoryNotes = [
    {
      name: 'Dark Cocoa',
      description: 'Deep, rich character.',
      detail: 'Fine ridges catch the light on the shell.',
      x: 24,
      y: 43,
      pinX: 20,
      pinY: 29,
    },
    {
      name: 'Caramel',
      description: 'Golden sweetness.',
      detail: 'A golden ribbon stretches between the two pieces.',
      x: 56,
      y: 54,
      pinX: 52,
      pinY: 76,
    },
    {
      name: 'Roasted Almond',
      description: 'A satisfying crunch.',
      detail: 'A pale almond piece sits in the broken edge.',
      x: 77,
      y: 62,
      pinX: 88,
      pinY: 75,
    },
  ] as const;

  let enhanced = $state(false);
  let selectedIndex = $state<number | null>(null);
  let focusIndex = $state(0);
  const selected = $derived(selectedIndex === null ? null : sensoryNotes[selectedIndex]);
  const focusPoint = $derived(sensoryNotes[focusIndex]!);

  onMount(() => {
    enhanced = true;
  });

  function inspect(index: number) {
    selectedIndex = selectedIndex === index ? null : index;
    focusIndex = index;
  }
</script>

<section id="break" class="perfect-break" aria-labelledby="break-title">
  <div class="break-layout frame">
    <div class="break-copy">
      <h2 id="break-title">The perfect <span>break</span></h2>
      <figure class="break-image">
        <div class="tasting-photo">
          <ProductImage image="break" sizes="(max-width: 1023px) 100vw, 70vw" />
          {#if enhanced}
            <div
              class="tasting-focus"
              class:active={selected !== null}
              style:--x={focusPoint.x + '%'}
              style:--y={focusPoint.y + '%'}
              aria-hidden="true"
            ></div>
            {#each sensoryNotes as note, index (note.name)}
              <button
                class="tasting-point"
                type="button"
                aria-label={note.name}
                aria-pressed={selectedIndex === index}
                style:--x={note.pinX + '%'}
                style:--y={note.pinY + '%'}
                onclick={() => inspect(index)}
              >
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              </button>
            {/each}
          {/if}
        </div>
        <figcaption class="tasting-caption">
          <span class="tasting-index">The tasting ritual</span>
          <span role="status">
            {#if selected}
              <strong>{selected.name}</strong> · {selected.detail}
            {:else if enhanced}
              Select a point to trace the break.
            {:else}
              Dark chocolate, golden caramel and roasted almonds.
            {/if}
          </span>
        </figcaption>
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
            {#each sensoryNotes as note, index (note.name)}
              <li class="sensory-note" class:current={selectedIndex === index}>
                <dl>
                  <dt>{note.name}</dt>
                  <dd>{note.description}</dd>
                </dl>
              </li>
            {/each}
          </ol>
        </div>
        <a class="tasting-finale" href="#reveal">
          See the complete bar <span aria-hidden="true">↘</span>
        </a>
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
    margin-inline-start: calc(-1 * var(--gutter));
    background: var(--color-espresso);
  }
  .tasting-photo {
    position: relative;
    aspect-ratio: 1672 / 941;
    isolation: isolate;
    overflow: clip;
  }
  .tasting-point {
    position: absolute;
    inset-inline-start: var(--x);
    inset-block-start: var(--y);
    display: grid;
    width: 44px;
    height: 44px;
    padding: 0;
    place-items: center;
    transform: translate(-50%, -50%);
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--color-cream);
    cursor: pointer;
  }
  .tasting-point span {
    display: grid;
    place-items: center;
    min-width: 1.8rem;
    min-height: 1.8rem;
    padding: 0.16rem;
    border: 1px solid var(--color-cream);
    border-radius: 50%;
    background: var(--color-espresso);
    font-size: 0.75rem;
    font-weight: 700;
    line-height: 1;
  }
  .tasting-point[aria-pressed='true'] span {
    background: var(--color-cream);
    color: var(--color-espresso);
  }
  .tasting-focus {
    position: absolute;
    inset: 0;
    transform: translate(var(--x), var(--y));
    opacity: 0;
    pointer-events: none;
    transition:
      transform 320ms cubic-bezier(0.2, 0.75, 0.25, 1),
      opacity 140ms ease-out;
  }
  .tasting-focus.active {
    opacity: 1;
  }
  .tasting-focus::before {
    content: '';
    position: absolute;
    inset: 0 auto auto 0;
    width: 2.5rem;
    height: 2.5rem;
    transform: translate(-50%, -50%);
    border: 1px solid var(--color-cream);
    border-radius: 50%;
    box-shadow: 0 0 0 1px var(--color-espresso);
  }
  .tasting-caption {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.45rem 1.5rem;
    min-block-size: 4.75rem;
    padding: 0.85rem var(--gutter);
    border-block: 1px solid var(--color-cocoa);
    font-size: 1rem;
  }
  .tasting-index {
    color: var(--color-copper);
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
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
  .sensory-note.current dt {
    text-decoration: underline;
    text-decoration-color: var(--color-copper);
    text-decoration-thickness: 1px;
    text-underline-offset: 0.24em;
  }
  dd {
    margin: 0.2rem 0 0;
    font-size: 1rem;
  }
  .tasting-finale {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    min-height: 44px;
    margin-top: 1.1rem;
    text-underline-offset: 0.24em;
  }
  .tasting-finale span {
    color: var(--color-copper);
  }
  @container (max-width: 40rem) {
    .tasting-caption {
      display: grid;
      align-content: start;
    }
    .tasting-caption [role='status'] {
      min-block-size: 2lh;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .tasting-focus {
      transition: none;
    }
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
  }
</style>
