import { describe, expect, it } from 'vitest';
import { headTags, site, type SiteIdentity } from '../../src/lib/config/site';

// Phase 4B: the deployment address and the share image stay pending until the owner confirms
// them; until then nothing that depends on them is published.
const value = (tags: ReturnType<typeof headTags>, key: string) =>
  tags.find((t) => ('property' in t ? t.property : 'name' in t ? t.name : t.rel) === key);

describe('page identity', () => {
  it('ships today without an address or a share image', () => {
    expect(site.url).toBeNull();
    expect(site.shareImage).toBeNull();
    const tags = headTags();
    for (const key of ['canonical', 'og:url', 'og:image', 'twitter:image'])
      expect(value(tags, key)).toBeUndefined();
    expect(value(tags, 'twitter:card')).toMatchObject({ content: 'summary' });
    expect(value(tags, 'og:title')).toMatchObject({ content: 'KAI Chocolate — Midnight Caramel' });
    // The fictional disclosure travels with every preview.
    expect(value(tags, 'description')).toMatchObject({
      content: expect.stringContaining('fictional'),
    });
    expect(value(tags, 'og:description')).toMatchObject({
      content: expect.stringContaining('fictional'),
    });
  });

  const confirmed: SiteIdentity = {
    ...site,
    url: 'https://owner.example/kai-chocolate/',
    shareImage: { path: 'share/kai.jpg', width: 1200, height: 630, alt: 'KAI wrapper' },
  };

  it('publishes absolute canonical, og:url and image addresses once confirmed', () => {
    const tags = headTags(confirmed);
    expect(value(tags, 'canonical')).toMatchObject({
      href: 'https://owner.example/kai-chocolate/',
    });
    expect(value(tags, 'og:url')).toMatchObject({
      content: 'https://owner.example/kai-chocolate/',
    });
    expect(value(tags, 'og:image')).toMatchObject({
      content: 'https://owner.example/kai-chocolate/share/kai.jpg',
    });
    expect(value(tags, 'og:image:width')).toMatchObject({ content: '1200' });
    expect(value(tags, 'twitter:card')).toMatchObject({ content: 'summary_large_image' });
  });

  it('never publishes an image without the site address', () => {
    const tags = headTags({ ...confirmed, url: null });
    expect(value(tags, 'og:image')).toBeUndefined();
    expect(value(tags, 'twitter:card')).toMatchObject({ content: 'summary' });
  });

  it.each([
    'http://owner.example/kai-chocolate/',
    'https://owner.example/kai-chocolate',
    'https://owner.example/?preview=1',
  ])('refuses an ambiguous address %s', (url) => {
    expect(() => headTags({ ...site, url })).toThrow('site.url');
  });

  it.each(['/share/kai.jpg', 'https://cdn.example/kai.jpg'])(
    'refuses a share image outside the site %s',
    (path) => {
      expect(() =>
        headTags({ ...confirmed, shareImage: { ...confirmed.shareImage!, path } }),
      ).toThrow('shareImage');
    },
  );
});
