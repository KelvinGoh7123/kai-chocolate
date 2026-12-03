<script lang="ts">
  import '../app.css';
  import { asset } from '$app/paths';
  import displayFont from '../lib/assets/fonts/instrument-serif-latin-400.woff2?url';
  import bodyFont from '../lib/assets/fonts/manrope-latin-variable.woff2?url';

  let { children } = $props();
</script>

<svelte:head>
  <!-- Phase 4B: the wrapper's K in copper on espresso (an .ico for browsers without SVG icons)
       and the KAI CHOCOLATE lockup for home screens. -->
  <link rel="icon" href={asset('favicon.ico')} sizes="32x32" />
  <link rel="icon" href={asset('favicon.svg')} type="image/svg+xml" />
  <link rel="apple-touch-icon" href={asset('apple-touch-icon.png')} />
  <link rel="preload" href={displayFont} as="font" type="font/woff2" crossorigin="anonymous" />
  <link rel="preload" href={bodyFont} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

{@render children()}
