<script lang="ts">
  // The wrapper's copper line art, redrawn as a single editorial rule: a horizon with two
  // nested, overlapping peaks, like the foil mountains on the Midnight Caramel package.
  // Every stroke has pathLength 1000, so motion can draw it with one dash offset. At rest (and
  // without JavaScript or motion) it is simply drawn.
  let {
    at = 0.42,
    height = 120,
    flip = false,
  }: { at?: number; height?: number; flip?: boolean } = $props();

  const width = 1440;
  const paths = $derived.by(() => {
    const base = height - 0.5;
    const peak = (center: number, half: number, rise: number) =>
      `M${center - half} ${base} L${center} ${base - rise} L${center + half} ${base}`;
    const c = Math.round(width * at);
    const h = height - 4;
    return [
      `M0 ${base} H${width}`,
      peak(c, h * 1.05, h),
      peak(c, h * 0.6, h * 0.57),
      peak(c + h * 1.2, h * 0.86, h * 0.72),
      peak(c + h * 1.2, h * 0.42, h * 0.35),
    ];
  });
</script>

<svg
  class="peak-line"
  class:flip
  viewBox="0 0 {width} {height}"
  preserveAspectRatio="xMidYMax slice"
  aria-hidden="true"
  focusable="false"
>
  {#each paths as d, index (index)}
    <path {d} pathLength="1000" />
  {/each}
</svg>

<style>
  /* Sliced, not scaled: the peaks keep their size on a phone and the horizon still runs
     edge to edge. Containers set the height. */
  .peak-line {
    display: block;
    width: 100%;
    height: var(--peak-height, 7rem);
    overflow: visible;
  }
  .flip {
    transform: scaleY(-1);
  }
  path {
    fill: none;
    stroke: var(--peak-color, var(--color-copper));
    stroke-width: 1;
    stroke-linejoin: miter;
    vector-effect: non-scaling-stroke;
  }
</style>
