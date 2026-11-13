import { describe, expect, it } from 'vitest';
import { imageAttributes } from '../../src/lib/media/manifest';

describe('responsive publication images', () => {
  it('uses only optimized responsive sources at the local root', () => {
    const attributes = imageAttributes('packaging', '');
    expect(attributes.src).toBe('/media/images/kai-packaging-1672.webp');
    expect(attributes.srcset).toBe(
      '/media/images/kai-packaging-480.webp 480w, /media/images/kai-packaging-800.webp 800w, /media/images/kai-packaging-1200.webp 1200w, /media/images/kai-packaging-1672.webp 1672w',
    );
    expect([attributes.width, attributes.height]).toEqual([1672, 941]);
  });

  it('prefixes every srcset candidate for a GitHub Pages project', () => {
    const attributes = imageAttributes('break', '/kai-chocolate');
    expect(attributes.src).toBe('/kai-chocolate/media/images/kai-break-1672.webp');
    expect(attributes.srcset.split(', ')).toEqual([
      '/kai-chocolate/media/images/kai-break-480.webp 480w',
      '/kai-chocolate/media/images/kai-break-800.webp 800w',
      '/kai-chocolate/media/images/kai-break-1200.webp 1200w',
      '/kai-chocolate/media/images/kai-break-1672.webp 1672w',
    ]);
  });
});
