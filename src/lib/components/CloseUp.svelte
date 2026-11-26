<script lang="ts">
  import { resolve } from '$app/paths';
  import { imageAttributes, type ProductImageKey } from '../media/manifest';

  // A close-up is the same approved photograph seen through a smaller window: the source is
  // scaled uniformly (never stretched) and centred on one photographed detail.
  let {
    image,
    alt,
    x,
    y,
    zoom,
    sizes,
    class: className = '',
  }: {
    image: ProductImageKey;
    alt: string;
    x: number;
    y: number;
    zoom: number;
    sizes: string;
    class?: string;
  } = $props();
</script>

<div class="closeup {className}" style:--fx={x + '%'} style:--fy={y + '%'} style:--zoom={zoom}>
  <img
    {...imageAttributes(image, resolve('/').replace(/\/$/, ''))}
    {alt}
    {sizes}
    loading="lazy"
    decoding="async"
  />
</div>
