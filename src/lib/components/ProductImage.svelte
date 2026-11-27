<script lang="ts">
  import { resolve } from '$app/paths';
  import { imageAttributes, productImages, type ProductImageKey } from '../media/manifest';

  let {
    image,
    sizes = '100vw',
    priority = false,
    decorative = false,
    fit = 'contain',
    wideContain = false,
    focal,
  }: {
    image: ProductImageKey;
    sizes?: string;
    priority?: boolean;
    decorative?: boolean;
    fit?: 'contain' | 'cover';
    wideContain?: boolean;
    // A deliberate frame of the same photograph (V2.10 phone crops); the source is unchanged.
    focal?: string;
  } = $props();
</script>

<img
  {...imageAttributes(image, resolve('/').replace(/\/$/, ''))}
  alt={decorative ? '' : productImages[image].alt}
  {sizes}
  loading={priority ? 'eager' : 'lazy'}
  fetchpriority={priority ? 'high' : 'auto'}
  decoding="async"
  class:wide-contain={wideContain}
  style:--image-fit={fit}
  style:object-position={focal ?? productImages[image].focal}
/>

<style>
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: var(--image-fit);
  }
  @media (min-aspect-ratio: 2/1) {
    .wide-contain {
      object-fit: contain;
    }
  }
</style>
