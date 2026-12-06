<script lang="ts">
  import { onMount } from 'svelte';

  // KAI V2.11 chapter index, V2.12 editorial folio: a slim copper rule of ticks on the right
  // edge of large screens. Collapsed, it shows only the ticks and the number of the chapter
  // being read, set beside a facet (the three intertitles have a facet and no number). Hovered
  // or focused, it opens into the full index on an espresso panel, ruled in from the edge. It
  // takes the tone of what lies beneath it (copper on the dark chapters, cocoa on cream), so it
  // never needs a box over the photographs. It is plain fragment navigation (native scroll,
  // keyboard, touch); it waits off screen while the film plays and needs scripts to know where
  // the reader is, so without them the header and footer navigation serve instead.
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
  let tone = $state<'dark' | 'light'>('dark');
  // Which way the reader last moved between chapters, so the number arrives from that side.
  let direction = $state<'down' | 'up'>('down');
  let nav: HTMLElement;

  onMount(() => {
    const hero = document.getElementById('hero');
    const sections = chapters
      .map(({ id }) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    const order = chapters.map(({ id }) => id);
    // Is the surface beneath the index light? The first painted background under its middle
    // decides; the Geometry room counts as dark once its lights are down in the held sequence.
    const lightBeneath = () => {
      const x = innerWidth - 20;
      const y = innerHeight / 2;
      const hit = document.elementsFromPoint(x, y).find((node) => !nav.contains(node));
      if (!hit) return false;
      const geometry = hit.closest('#geometry');
      if (geometry) {
        const veil = geometry.querySelector('.geometry-veil');
        if (veil && Number(getComputedStyle(veil).opacity) > 0.5) return false;
      }
      for (let node: Element | null = hit; node; node = node.parentElement) {
        const color = getComputedStyle(node).backgroundColor;
        const rgb = color.match(/[\d.]+/g)?.map(Number);
        if (!rgb || (rgb.length > 3 && rgb[3]! < 0.5)) continue;
        // Relative luminance, roughly: cream is about 0.8, espresso and cocoa well under 0.2.
        return (0.2126 * rgb[0]! + 0.7152 * rgb[1]! + 0.0722 * rgb[2]!) / 255 > 0.6;
      }
      return false;
    };
    // The chapter crossing the middle of the screen is the one being read.
    const locate = () => {
      const line = innerHeight * 0.5;
      let found = '';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) found = section.id;
      }
      if (found !== current && current && found)
        direction = order.indexOf(found) > order.indexOf(current) ? 'down' : 'up';
      current = found;
      film = hero ? hero.getBoundingClientRect().bottom > innerHeight * 0.35 : false;
      tone = lightBeneath() ? 'light' : 'dark';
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

<nav
  bind:this={nav}
  class="chapter-index"
  aria-label="Chapters"
  data-ready={ready}
  data-film={film}
  data-tone={tone}
  data-direction={direction}
>
  <ol>
    {#each chapters as chapter (chapter.id)}
      <li>
        <a
          href={`#${chapter.id}`}
          class:folio={chapter.folio}
          aria-current={current === chapter.id ? 'location' : undefined}
        >
          <!-- The number sits at the very edge, in the margin, so it is never set across the
               edge of a photograph; every tick starts from the same line. -->
          {#if chapter.folio}<b aria-hidden="true">{chapter.folio}</b>{:else}<i aria-hidden="true"
            ></i>{/if}
          <span class="tick" aria-hidden="true"></span>
          <span class="label">{chapter.label}</span>
        </a>
      </li>
    {/each}
  </ol>
</nav>

<style>
  .chapter-index {
    --ink: var(--color-copper);
    --ink-strong: var(--color-cream);
    display: none;
  }
  /* On cream the rule is cocoa and the number espresso (both above 7:1 on cream). */
  .chapter-index[data-tone='light'] {
    --ink: var(--color-cocoa);
    --ink-strong: var(--color-espresso);
  }
  @media (min-width: 1024px) and (min-height: 640px) {
    .chapter-index[data-ready='true'] {
      display: block;
      position: fixed;
      inset-inline-end: clamp(0.25rem, 0.8vw, 0.9rem);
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
    position: relative;
    display: grid;
    justify-items: end;
    margin: 0;
    padding: 0.35rem 0;
    list-style: none;
  }
  /* The opened index's panel, ruled in from the edge of the screen. */
  ol::before {
    content: '';
    position: absolute;
    inset: 0 -0.25rem 0 -0.75rem;
    background: rgb(22 10 7 / 0.92);
    border-inline-start: 1px solid rgb(198 124 72 / 0.45);
    clip-path: inset(0 0 0 100%);
    transition: clip-path 320ms cubic-bezier(0.65, 0, 0.35, 1);
    pointer-events: none;
  }
  .chapter-index:is(:hover, :focus-within) {
    --ink: var(--color-copper);
    --ink-strong: var(--color-cream);
  }
  .chapter-index:is(:hover, :focus-within) ol::before {
    clip-path: inset(0 0 0 0);
  }
  li {
    position: relative;
  }
  a {
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
    gap: 0.5rem;
    min-height: 32px;
    min-width: 44px;
    padding-inline: 0.5rem;
    color: var(--ink);
    text-decoration: none;
    transition: color 240ms ease-out;
  }
  /* Phase 4E: on a touch screen wide and tall enough for the index (a tablet on its side) each
     chapter gets a full 44 px row; the ticks keep their size, only their spacing opens. */
  @media (pointer: coarse) {
    a {
      min-height: 44px;
    }
  }
  .tick {
    position: relative;
    flex: 0 0 auto;
    width: 0.75rem;
    height: 1px;
    background: currentColor;
    opacity: 0.6;
    transition:
      width 420ms cubic-bezier(0.22, 0.8, 0.2, 1),
      opacity 240ms ease-out;
  }
  .folio .tick {
    width: 1.15rem;
  }
  /* The chapter being read: a longer rule ending in a facet, the mould's own diamond. */
  .tick::before {
    content: '';
    position: absolute;
    inset-inline-start: -4px;
    top: -3px;
    width: 5px;
    height: 5px;
    border: 1px solid currentColor;
    rotate: 45deg;
    scale: 0;
    transition: scale 320ms cubic-bezier(0.22, 0.8, 0.2, 1);
  }
  a[aria-current] .tick {
    opacity: 1;
    width: 2.4rem;
  }
  a[aria-current] .tick::before {
    scale: 1;
  }
  b,
  i {
    min-width: 2ch;
  }
  b {
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    line-height: 1;
    text-align: end;
    color: var(--ink-strong);
    opacity: 0;
    translate: 0 0.45em;
    transition:
      opacity 280ms ease-out,
      translate 420ms cubic-bezier(0.22, 0.8, 0.2, 1),
      color 240ms ease-out;
  }
  .chapter-index[data-direction='up'] b {
    translate: 0 -0.45em;
  }
  /* Collapsed, only the current chapter's number is set; opened, every number is. */
  a[aria-current] b,
  .chapter-index:is(:hover, :focus-within) b {
    opacity: 1;
    translate: 0 0;
  }
  .chapter-index:is(:hover, :focus-within) a:not([aria-current]) b {
    color: var(--color-copper);
  }
  /* The chapters' names are read aloud always, and shown when the index is opened. */
  .label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .chapter-index:is(:hover, :focus-within) .label {
    position: static;
    width: auto;
    height: auto;
    overflow: visible;
    clip-path: none;
    color: rgb(245 230 211 / 0.82);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    animation: label-rule 360ms cubic-bezier(0.22, 0.8, 0.2, 1) both;
  }
  .chapter-index:is(:hover, :focus-within) a:is([aria-current], :hover, :focus-visible) .label {
    color: var(--color-cream);
  }
  @keyframes label-rule {
    from {
      clip-path: inset(-0.2em 0 -0.2em 100%);
    }
    to {
      clip-path: inset(-0.2em 0 -0.2em 0);
    }
  }
  a:is(:hover, :focus-visible) .tick {
    opacity: 1;
    width: 2.4rem;
  }
  @media (prefers-reduced-motion: reduce) {
    .chapter-index[data-ready='true'],
    ol::before,
    a,
    .tick,
    .tick::before,
    b {
      transition: none;
    }
    .chapter-index:is(:hover, :focus-within) .label {
      animation: none;
    }
  }
</style>
