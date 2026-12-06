<script lang="ts">
  import { onMount } from 'svelte';
  import { CUE_EVENT, cue, type CueDetail } from '../sound/cues';
  import { SOUND_DESIGN } from '../sound/config';
  import { createEngine, type Engine } from '../sound/engine';

  // KAI V2.16 The Sound of Midnight. Sound is off until the visitor turns it on here; nothing
  // plays before that, nothing is remembered for the next visit, and scrolling alone never
  // starts it. The control is the wrapper's copper horizon: silent, its peaks lie almost flat;
  // on, they rise and move with what is actually playing, a level meter in the brand's own
  // line. It begins in the header and, once the header and the film have left the screen,
  // waits at the lower left of the page (on phones, upright or on their side, only while sound is on), taking the tone
  // of what lies beneath it. It needs
  // scripts and Web Audio, so without them it never appears (the slot keeps its place).
  let supported = $state(false);
  let playing = $state(false);
  // Away: the header and the film have left the screen. On phones the control docks only
  // while sound is on (so it can always be turned off), never as a standing invitation.
  let away = $state(false);
  let narrow = $state(false);
  let lingerAt = $state<number | null>(null);
  const docked = $derived(away && (playing || !narrow || lingerAt !== null));
  let tone = $state<'dark' | 'light'>('dark');
  let busy = false;
  let engine: Engine | undefined;
  let button = $state<HTMLButtonElement>();
  let glyph = $state<SVGSVGElement>();

  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  async function toggle() {
    if (busy) return;
    busy = true;
    try {
      if (playing) {
        // Turned off on a phone: it stays where the visitor's finger is until they move on.
        lingerAt = scrollY;
        playing = false;
        await engine?.off();
      } else {
        // Created inside the click, so every browser lets it start.
        engine ??= createEngine(SOUND_DESIGN === 'off' ? 'v218' : SOUND_DESIGN);
        playing = true;
        await engine.on();
        meter();
      }
    } finally {
      busy = false;
    }
  }

  // The horizon's peaks follow the output level (smoothed); still under reduced motion.
  let frame = 0;
  let lift = 0;
  function meter() {
    cancelAnimationFrame(frame);
    const step = () => {
      const target = playing ? (still() ? 0.85 : 0.6 + (engine?.level() ?? 0) * 0.4) : 0.08;
      lift += (target - lift) * (still() ? 1 : 0.12);
      glyph?.style.setProperty('--lift', lift.toFixed(3));
      if (playing || Math.abs(lift - target) > 0.01) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }

  onMount(() => {
    // V2.17: SOUND_DESIGN 'off' removes sound from the site entirely.
    supported =
      SOUND_DESIGN !== 'off' &&
      ('AudioContext' in window ||
        'webkitAudioContext' in (window as unknown as Record<string, unknown>));
    if (!supported) return;
    const header = document.getElementById('page-top');
    const hero = document.getElementById('hero');
    const campaign = document.querySelector<HTMLElement>('.campaign');
    const footer = document.querySelector<HTMLElement>('.site-footer');

    // Story cues from the motion runtime and the Tasting Ritual.
    const listen = (event: Event) => engine?.cue((event as CustomEvent<CueDetail>).detail);
    addEventListener(CUE_EVENT, listen);

    // Moments the runtime does not choreograph on this screen are found here instead, and only
    // on the way down into them (entering from below).
    const watch = new IntersectionObserver(
      (entries) => {
        if (!playing) return;
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.boundingClientRect.top <= 0) continue;
          const node = entry.target as HTMLElement;
          // V2.17: the manifesto and the geometry survey, as their titles arrive.
          if (node.matches('#philosophy-title')) cue('philosophy');
          else if (node.matches('#geometry-title')) cue('geometry');
          else if (node.matches('.liquid-image')) cue('liquid');
          // In the held sequence the runtime sounds the snap exactly as the macro breaks.
          else if (node.matches('.break-image') && campaign?.dataset.cut !== 'on') cue('snap');
          // With motion, the runtime sounds the resolution as the foil fills.
          else if (node.matches('.reveal-kai') && campaign?.dataset.motion !== 'ready')
            cue('resolve');
        }
      },
      { threshold: 0.5 },
    );
    for (const selector of [
      '#philosophy-title',
      '#geometry-title',
      '.liquid-image',
      '#break .break-image',
      '.reveal-kai',
    ])
      for (const node of document.querySelectorAll(selector)) watch.observe(node);

    // Where the control is: in the header, or docked once the header and the film are gone.
    const lightBeneath = () => {
      if (!button) return false;
      // Where the docked control sits (or will sit): its own box once it is there.
      const box = docked ? button.getBoundingClientRect() : null;
      const x = box ? box.left + box.width / 2 : Math.min(innerWidth / 2, 80);
      const y = box ? box.top + box.height / 2 : innerHeight - 24;
      const hit = document.elementsFromPoint(x, y).find((node) => !button!.contains(node));
      for (let node: Element | null = hit ?? null; node; node = node.parentElement) {
        // Phase 4A: the philosophy's cream threshold is the horizon's own ::after, hit only
        // where it is raised.
        if (node.matches('.ph-horizon')) return true;
        // Phase 4B: a photograph or the film is a dark ground, whatever the section behind it
        // (the Geometry bar fills a cream chapter, and dark ink vanished on it).
        if (node.matches('img, video')) return false;
        const rgb = getComputedStyle(node)
          .backgroundColor.match(/[\d.]+/g)
          ?.map(Number);
        if (!rgb || (rgb.length > 3 && rgb[3]! < 0.5)) continue;
        return (0.2126 * rgb[0]! + 0.7152 * rgb[1]! + 0.0722 * rgb[2]!) / 255 > 0.6;
      }
      return false;
    };
    let scheduled = 0;
    const place = () => {
      scheduled = 0;
      const headerGone = header ? header.getBoundingClientRect().bottom < 0 : true;
      const filmGone = hero ? hero.getBoundingClientRect().bottom < innerHeight * 0.35 : true;
      away = headerGone && filmGone;
      // The footer's links are never covered: the docked control rests on its top edge.
      const footerTop = footer ? footer.getBoundingClientRect().top : innerHeight;
      button?.style.setProperty('--above', `${Math.max(0, innerHeight - footerTop)}px`);
      // Phase 4E: a phone on its side has no more room beneath the words than one upright, so it
      // too docks the control only while sound is on.
      narrow = matchMedia('(max-width: 600px), (max-height: 500px)').matches;
      if (lingerAt !== null && Math.abs(scrollY - lingerAt) > 160) lingerAt = null;
      tone = away && lightBeneath() ? 'light' : 'dark';
    };
    const schedule = () => {
      scheduled ||= requestAnimationFrame(place);
    };
    // Phase 4A: scrubbed scenes keep moving for up to a second after the scroll stops (the
    // philosophy's cream rises beneath the docked control), so look again once they settle.
    let settle = 0;
    const scrolled = () => {
      schedule();
      clearTimeout(settle);
      settle = window.setTimeout(schedule, 1000);
    };
    place();
    addEventListener('scroll', scrolled, { passive: true });
    addEventListener('resize', schedule);

    // Leaving the page ends the sound; coming back from the back-forward cache starts silent.
    const leave = () => {
      cancelAnimationFrame(frame);
      engine?.close();
      engine = undefined;
      playing = false;
      glyph?.style.setProperty('--lift', '0.08');
    };
    addEventListener('pagehide', leave);
    return () => {
      leave();
      watch.disconnect();
      cancelAnimationFrame(scheduled);
      removeEventListener(CUE_EVENT, listen);
      removeEventListener('scroll', scrolled);
      clearTimeout(settle);
      removeEventListener('resize', schedule);
      removeEventListener('pagehide', leave);
    };
  });
</script>

<span class="sound-slot">
  {#if supported}
    <button
      bind:this={button}
      type="button"
      class="sound"
      aria-pressed={playing}
      data-docked={docked}
      data-tone={tone}
      onclick={toggle}
    >
      <svg
        bind:this={glyph}
        class="horizon"
        viewBox="0 0 36 16"
        aria-hidden="true"
        focusable="false"
      >
        <g class="peaks">
          <path d="M3 15.5 L13 3.5 L23 15.5" />
          <path d="M8 15.5 L13 9.5 L18 15.5" />
          <path d="M17 15.5 L25 6.5 L33 15.5" />
        </g>
        <path class="line" d="M0 15.5 H36" />
      </svg>
      <span class="label">Sound</span>
      <span class="state" aria-hidden="true">{playing ? 'On' : 'Off'}</span>
    </button>
  {/if}
</span>

<style>
  /* The slot keeps the header's layout the same with or without the control. */
  .sound-slot {
    display: inline-flex;
    min-width: 8.5rem;
    min-height: 44px;
    justify-content: flex-end;
  }
  .sound {
    --ink: var(--color-copper);
    --ink-strong: var(--color-cream);
    /* Set like the navigation links beside it, so the horizon lies on their baseline. */
    display: inline-flex;
    align-items: baseline;
    gap: 0.6rem;
    min-height: 44px;
    padding: 0.7rem 0.15rem 0;
    border: 0;
    background: none;
    color: var(--ink-strong);
    font: inherit;
    font-size: 0.9375rem;
    cursor: pointer;
  }
  .sound[data-tone='light'] {
    --ink: var(--color-cocoa);
    --ink-strong: var(--color-espresso);
  }
  .horizon {
    --lift: 0.08;
    width: 2.25rem;
    height: 1rem;
    overflow: visible;
  }
  .horizon path {
    fill: none;
    stroke: var(--ink);
    stroke-width: 1;
    stroke-linejoin: miter;
    vector-effect: non-scaling-stroke;
  }
  .peaks {
    transform-box: view-box;
    transform-origin: 50% 97%;
    transform: scaleY(var(--lift));
  }
  .state {
    min-width: 1.6em;
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--ink);
  }
  @media (hover: hover) {
    .sound:hover .label {
      color: var(--ink);
    }
  }
  /* Docked: the lower left of the page, below everything that reads, above nothing that moves
     with the film. It arrives from beneath, once. */
  .sound[data-docked='true'] {
    position: fixed;
    left: max(
      var(--gutter),
      (100vw - var(--content-width)) / 2 + var(--gutter),
      env(safe-area-inset-left)
    );
    bottom: calc(max(0.6rem, env(safe-area-inset-bottom)) + var(--above, 0px));
    z-index: 30;
    min-height: 44px;
    padding: 0 0.15rem;
    align-items: center;
    font-size: 0.8125rem;
    /* Legible over photographs without a box: a soft dark (or light) halo behind the letters. */
    text-shadow: 0 0 0.9rem rgb(22 10 7 / 0.9);
  }
  .sound[data-docked='true'][data-tone='light'] {
    text-shadow: 0 0 0.9rem rgb(245 230 211 / 0.9);
  }
  /* Phase 4B: Windows High Contrast drops the halo, and the docked control's words then ran
     into whatever text passed beneath it; there it stands on its own plate. */
  @media (forced-colors: active) {
    .sound[data-docked='true'] {
      padding-inline: 0.5rem;
      border: 1px solid CanvasText;
      background: Canvas;
    }
  }
  @media (prefers-reduced-motion: no-preference) {
    .sound[data-docked='true'] {
      animation: sound-dock 520ms cubic-bezier(0.22, 0.8, 0.2, 1);
    }
  }
  @keyframes sound-dock {
    from {
      opacity: 0;
      translate: 0 0.6rem;
    }
  }
  @media (max-width: 600px) {
    .sound-slot {
      min-width: 0;
    }
    .sound {
      padding-top: 0;
    }
  }
  /* The narrowest phones keep the header on two lines: in the header the words alone carry
     the control (the horizon returns once it docks). */
  @media (max-width: 360px) {
    .sound:not([data-docked='true']) .horizon {
      display: none;
    }
    .sound:not([data-docked='true']) {
      gap: 0.4rem;
      padding-inline: 0;
    }
  }
</style>
