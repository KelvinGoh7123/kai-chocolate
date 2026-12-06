<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { resolve } from '$app/paths';
  import { cinematicFilm } from '../media/manifest';
  import { shouldPlay, type PlaybackPolicy } from '../media/playback-policy';
  import CinematicOverlay from './CinematicOverlay.svelte';
  import VideoPlaybackControl from './VideoPlaybackControl.svelte';

  type Phase = 'static' | 'loading' | 'playing' | 'paused' | 'blocked' | 'failed' | 'ended';
  let phase = $state<Phase>('static');
  let attached = $state(false);
  let source = $state('');
  let reduced = $state(true);
  let supported = $state(false);
  let finalFrame = $state(false);
  let stage: HTMLDivElement;
  let video: HTMLVideoElement | undefined = $state();
  let toggle = () => {};
  let loaded = $state(() => {});
  let playing = $state(() => {});
  let failed = $state(() => {});
  let ended = $state(() => {});
  let waiting = $state(() => {});
  const url = (path: string) => `${resolve('/').replace(/\/$/, '')}${path}`;

  onMount(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    supported = Boolean(
      document.createElement('video').canPlayType('video/mp4; codecs="avc1.4D401F"'),
    );
    const policy: PlaybackPolicy = {
      reducedMotion: motion.matches,
      visible: !document.hidden,
      inView: false,
      userPaused: false,
      ended: false,
      failed: false,
    };
    let disposed = false;
    let pending = false;
    let generation = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const clearTimer = () => {
      clearTimeout(timer);
      timer = undefined;
    };
    const pause = () => {
      video?.pause();
      if (phase === 'playing') phase = 'paused';
    };
    failed = () => {
      clearTimer();
      policy.failed = true;
      phase = 'failed';
      pause();
    };
    const armTimer = () => {
      clearTimer();
      timer = setTimeout(failed, 15000);
    };
    const attempt = async () => {
      if (!video || pending || !shouldPlay(policy) || disposed) return;
      const element = video;
      const request = generation;
      pending = true;
      element.muted = true;
      try {
        await element.play();
        if (disposed || request !== generation || !shouldPlay(policy)) element.pause();
      } catch {
        if (!disposed && request === generation && shouldPlay(policy)) {
          clearTimer();
          policy.userPaused = true;
          phase = 'blocked';
        }
      } finally {
        if (request === generation) pending = false;
      }
    };
    const reconcile = async () => {
      if (!shouldPlay(policy) || !supported) {
        clearTimer();
        pause();
        return;
      }
      if (!attached) {
        attached = true;
        phase = 'loading';
        source = url(innerWidth <= 768 ? cinematicFilm.mobile.src : cinematicFilm.desktop.src);
        armTimer();
        await tick();
        if (disposed || policy.reducedMotion) return;
      }
      if (video && video.readyState >= 2) void attempt();
      else if (!timer) armTimer();
    };
    loaded = () => {
      clearTimer();
      void reconcile();
    };
    playing = () => {
      if (!shouldPlay(policy)) {
        pause();
        return;
      }
      clearTimer();
      phase = 'playing';
    };
    waiting = () => {
      if (shouldPlay(policy)) armTimer();
    };
    ended = () => {
      clearTimer();
      policy.ended = true;
      finalFrame = true;
      phase = 'ended';
    };
    toggle = () => {
      if (phase === 'playing' || phase === 'loading') {
        policy.userPaused = true;
        clearTimer();
        pause();
        phase = 'paused';
      } else {
        policy.userPaused = false;
        if (policy.ended) {
          policy.ended = false;
          finalFrame = false;
          if (video) video.currentTime = 0;
        }
        if (policy.failed) {
          policy.failed = false;
          phase = 'loading';
          video?.load();
          armTimer();
        }
        void reconcile();
      }
    };
    const visibility = () => {
      policy.visible = !document.hidden;
      void reconcile();
    };
    const preference = () => {
      reduced = motion.matches;
      policy.reducedMotion = reduced;
      if (reduced) {
        generation++;
        pending = false;
        clearTimer();
        pause();
        video?.removeAttribute('src');
        video?.load();
        attached = false;
        source = '';
        phase = 'static';
      } else void reconcile();
    };
    preference();
    const observer = new IntersectionObserver(
      ([entry]) => {
        policy.inView = Boolean(entry?.isIntersecting);
        void reconcile();
      },
      { threshold: 0.05 },
    );
    observer.observe(stage);
    document.addEventListener('visibilitychange', visibility);
    motion.addEventListener('change', preference);
    return () => {
      disposed = true;
      generation++;
      clearTimer();
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      motion.removeEventListener('change', preference);
      video?.pause();
    };
  });
</script>

<div class="film" bind:this={stage} data-playback={phase}>
  <div class="film-rectangle" id="kai-film">
    <img
      class="poster"
      src={url(cinematicFilm.poster.src)}
      width="1248"
      height="704"
      alt="KAI Midnight Caramel packaging lit in warm copper against an espresso background."
      fetchpriority="high"
    />
    {#if attached}
      <!-- Decorative silent film: all product meaning is present in the static campaign. -->
      <video
        id="kai-film-video"
        bind:this={video}
        src={source}
        muted
        playsinline
        preload="auto"
        poster={url(cinematicFilm.poster.src)}
        aria-hidden="true"
        tabindex="-1"
        class:revealed={phase === 'playing' || phase === 'paused' || phase === 'ended'}
        onloadeddata={loaded}
        oncanplay={loaded}
        onplaying={playing}
        onerror={failed}
        onended={ended}
        onwaiting={waiting}
      ></video>
    {/if}
    {#if finalFrame}
      <img
        class="final-frame"
        src={url(cinematicFilm.final.src)}
        width="1248"
        height="704"
        alt=""
      />
    {/if}
    <CinematicOverlay />
  </div>
  {#if !reduced && supported}
    <div class="playback">
      <VideoPlaybackControl
        playing={phase === 'playing' || phase === 'loading'}
        ended={finalFrame}
        onclick={() => toggle()}
      />
      <span class="sr-only" role="status"
        >{phase === 'blocked'
          ? 'Automatic playback unavailable. Use Play film to start.'
          : phase === 'failed'
            ? 'Film unavailable. The static campaign remains available.'
            : phase === 'ended'
              ? 'Film complete.'
              : ''}</span
      >
    </div>
  {/if}
</div>

<style>
  .film {
    position: relative;
    width: 100%;
    height: 100%;
    display: grid;
    place-items: center;
  }
  .film-rectangle {
    position: relative;
    /* The surrounding stage may size the frame; the 1248:704 ratio itself never changes. */
    width: var(--film-rect-w, min(100%, calc((100svh - 6.25rem) * 1.77273)));
    aspect-ratio: 1248 / 704;
  }
  img,
  video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  video,
  .final-frame {
    position: absolute;
    inset: 0;
  }
  video {
    opacity: 0;
    transition: opacity 400ms ease;
  }
  video.revealed {
    opacity: 1;
  }
  /* The control rests in the frame's top-right corner, clear of the title words. */
  .playback {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    z-index: 3;
    padding-inline: 0.65rem;
    background: rgb(22 10 7 / 0.92);
  }
  @media (max-width: 1000px) {
    .film-rectangle {
      width: var(--film-rect-w, 100%);
    }
  }
  /* Phones: the frame is too small to share a corner with the product, so the control steps
     out of the picture to the end of the title line above it. Only its mark shows there; the
     words stay its accessible name. */
  @media (max-width: 639px), (max-width: 700px) and (min-height: 501px) {
    .playback {
      top: auto;
      bottom: 100%;
      right: var(--gutter, 1.25rem);
      padding-inline: 0;
      background: transparent;
    }
    /* A restrained copper outline that is always there: opaque copper (about 6:1 on the
       espresso ground, where the 55% ring of V2.21 measured about 2.5:1), hairline-thin. */
    .playback :global(button) {
      justify-content: center;
      width: 44px;
      height: 44px;
      padding: 0;
      border: 1.5px solid var(--color-copper);
      border-radius: 50%;
      transition: background-color 160ms ease;
    }
    .playback :global(button:hover),
    .playback :global(button:active) {
      background: rgb(198 124 72 / 0.14);
    }
    .playback :global(.label) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    .playback :global(button:hover) {
      text-decoration: none;
    }
    /* Beside the title a typed glyph would read as a numeral ("Midnight II"), so the mark is
       drawn: two bars while the film plays, a triangle when it waits. */
    .playback :global(button > span[aria-hidden='true']) {
      display: block;
      width: 0.8rem;
      height: 0.95rem;
      margin-left: 0.15rem;
      font-size: 0;
      background: var(--color-copper);
      clip-path: polygon(0 0, 100% 50%, 0 100%);
    }
    .playback :global(button[data-state='playing'] > span[aria-hidden='true']) {
      width: 0.7rem;
      margin-left: 0;
      clip-path: none;
      background: linear-gradient(
        to right,
        var(--color-copper) 0 32%,
        transparent 32% 68%,
        var(--color-copper) 68%
      );
    }
  }
  @media (prefers-reduced-motion: reduce) {
    video {
      transition: none;
    }
  }
</style>
