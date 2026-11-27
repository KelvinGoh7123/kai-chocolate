<script lang="ts">
  import { onMount } from 'svelte';

  // KAI V2.11 chapter index: a slim copper rule of ticks on the right edge of large screens.
  // The five chapters carry their numbers; the three intertitles between them are short ticks.
  // It is plain fragment navigation (native scroll, keyboard, touch); it waits off screen while
  // the film plays and needs scripts to know where the reader is, so without them the header
  // and footer navigation serve instead.
  const chapters = [
    { id: 'signature', label: 'Signature', folio: '01' },
    { id: 'philosophy', label: 'The KAI philosophy' },
    { id: 'geometry', label: 'Geometry', folio: '02' },
    { id: 'break', label: 'The perfect break', folio: '03' },
    { id: 'contrast', label: 'The art of contrast' },
    { id: 'liquid', label: 'Liquid indulgence', folio: '04' },
    { id: 'ritual', label: 'The Midnight Ritual' },
    { id: 'reveal', label: 'The reveal', folio: '05' },
  ];

  let ready = $state(false);
  let film = $state(true);
  let current = $state('');

  onMount(() => {
    const hero = document.getElementById('hero');
    const sections = chapters
      .map(({ id }) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    // The chapter crossing the middle of the screen is the one being read.
    const locate = () => {
      const line = innerHeight * 0.5;
      let found = '';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) found = section.id;
      }
      current = found;
      film = hero ? hero.getBoundingClientRect().bottom > innerHeight * 0.35 : false;
    };
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        locate();
      });
    };
    locate();
    ready = true;
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    };
  });
</script>

<nav class="chapter-index" aria-label="Chapters" data-ready={ready} data-film={film}>
  <ol>
    {#each chapters as chapter (chapter.id)}
      <li>
        <a
          href={`#${chapter.id}`}
          class:folio={chapter.folio}
          aria-current={current === chapter.id ? 'location' : undefined}
        >
          <span class="tick" aria-hidden="true"></span>
          {#if chapter.folio}<b aria-hidden="true">{chapter.folio}</b>{/if}
          <span class="label">{chapter.label}</span>
        </a>
      </li>
    {/each}
  </ol>
</nav>

<style>
  .chapter-index {
    display: none;
  }
  @media (min-width: 1024px) and (min-height: 640px) {
    .chapter-index[data-ready='true'] {
      display: block;
      position: fixed;
      inset-inline-end: clamp(0.5rem, 1.2vw, 1.25rem);
      top: 50%;
      z-index: 30;
      translate: 0 -50%;
      transition:
        opacity 500ms ease-out,
        translate 500ms cubic-bezier(0.22, 0.8, 0.2, 1);
    }
    /* While the film is on screen the index waits beyond the edge; a keyboard still finds it. */
    .chapter-index[data-film='true']:not(:focus-within) {
      opacity: 0;
      translate: 1.5rem -50%;
      pointer-events: none;
    }
  }
  ol {
    display: grid;
    justify-items: end;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  a {
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
    gap: 0.6rem;
    min-height: 32px;
    min-width: 44px;
    padding-inline: 0.5rem;
    color: var(--color-copper);
    text-decoration: none;
  }
  .tick {
    flex: 0 0 auto;
    width: 0.9rem;
    height: 1px;
    background: currentColor;
    opacity: 0.55;
    transition:
      width 360ms cubic-bezier(0.22, 0.8, 0.2, 1),
      opacity 240ms ease-out;
  }
  .folio .tick {
    width: 1.4rem;
  }
  b {
    font-family: var(--font-display);
    font-size: 0.95rem;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    line-height: 1;
    padding: 0.15rem 0.3rem;
    background: rgb(22 10 7 / 0.9);
    color: rgb(198 124 72 / 0.85);
  }
  /* The chapter's name appears beside its tick only when it is approached. */
  .label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  a:is(:hover, :focus-visible) .label {
    position: static;
    width: auto;
    height: auto;
    clip-path: none;
    padding: 0.2rem 0.5rem;
    background: var(--color-espresso);
    color: var(--color-cream);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    animation: label-rule 320ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
  }
  @keyframes label-rule {
    from {
      clip-path: inset(0 0 0 100%);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  a:is(:hover, :focus-visible) .tick,
  a[aria-current] .tick {
    opacity: 1;
    width: 2.2rem;
  }
  a[aria-current] b {
    opacity: 1;
    color: var(--color-cream);
  }
  @media (prefers-reduced-motion: reduce) {
    .chapter-index[data-ready='true'],
    .tick {
      transition: none;
    }
    a:is(:hover, :focus-visible) .label {
      animation: none;
    }
  }
</style>
