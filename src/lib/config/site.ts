/*
 * Phase 4B — the page's identity for browsers, search and link previews.
 *
 * Two values are deliberately pending and must stay null until the owner confirms them:
 *
 *   url         the public address the site is deployed at, ending in a slash, for example the
 *               GitHub Pages address with its /kai-chocolate/ base. Phase 4E: it is supplied at
 *               build time as SITE_URL (validated against BASE_PATH in site-url.js), never
 *               written here. While unset, no canonical link and no og:url are published (a
 *               guessed address would be worse than none).
 *   shareImage  an approved share card published with the site, as a path relative to `url`.
 *               While null, no og:image or twitter:image is published. The recommended card
 *               (artifacts/p4b-review/share/) is a derivative of an approved photograph whose
 *               publication rights are still under review, so it is not in static/.
 *
 * Once the share image's rights are approved: set shareImage here, add the image file to static/ and to
 * src/lib/media/brand-icons.json (the static check refuses unlisted files), and rebuild.
 */
// Defined by vite.config.ts from SITE_URL; absent where Vite does not build the page (unit tests).
declare const __KAI_SITE_URL__: string | null | undefined;

export type ShareImage = { path: string; width: number; height: number; alt: string };
export type SiteIdentity = {
  name: string;
  title: string;
  description: string;
  shareDescription: string;
  themeColor: `#${string}`;
  url: string | null;
  shareImage: ShareImage | null;
};

export const site: SiteIdentity = {
  name: 'KAI Chocolate',
  title: 'KAI Chocolate — Midnight Caramel',
  description:
    'KAI Chocolate — Midnight Caramel: dark chocolate, golden caramel and roasted almonds, crafted for the moment. A fictional chocolate brand and personal portfolio project.',
  shareDescription:
    'Crafted for the Moment. A fictional chocolate brand and personal portfolio project.',
  themeColor: '#160A07',
  url: typeof __KAI_SITE_URL__ === 'string' ? __KAI_SITE_URL__ : null,
  shareImage: null,
};

export type HeadTag =
  | { tag: 'meta'; name: string; content: string }
  | { tag: 'meta'; property: string; content: string }
  | { tag: 'link'; rel: string; href: string };

/** The page's head tags. Address-dependent tags appear only once the address is confirmed. */
export function headTags(identity: SiteIdentity = site): HeadTag[] {
  const tags: HeadTag[] = [
    { tag: 'meta', name: 'description', content: identity.description },
    { tag: 'meta', name: 'theme-color', content: identity.themeColor },
    { tag: 'meta', property: 'og:type', content: 'website' },
    { tag: 'meta', property: 'og:site_name', content: identity.name },
    { tag: 'meta', property: 'og:title', content: identity.title },
    { tag: 'meta', property: 'og:description', content: identity.shareDescription },
  ];
  let url: URL | undefined;
  if (identity.url !== null) {
    url = new URL(identity.url);
    if (url.protocol !== 'https:' || !url.pathname.endsWith('/') || url.search || url.hash)
      throw new Error('site.url must be an https address ending in a slash, with no query.');
    tags.push(
      { tag: 'link', rel: 'canonical', href: url.href },
      { tag: 'meta', property: 'og:url', content: url.href },
    );
  }
  // An image needs an absolute address, so it waits for the site's own.
  const image = url && identity.shareImage;
  if (image) {
    if (/^(?:[a-z][a-z\d+.-]*:|\/)/i.test(image.path))
      throw new Error('site.shareImage.path must be relative to site.url.');
    const href = new URL(image.path, url).href;
    tags.push(
      { tag: 'meta', property: 'og:image', content: href },
      { tag: 'meta', property: 'og:image:width', content: String(image.width) },
      { tag: 'meta', property: 'og:image:height', content: String(image.height) },
      { tag: 'meta', property: 'og:image:alt', content: image.alt },
      { tag: 'meta', name: 'twitter:card', content: 'summary_large_image' },
      { tag: 'meta', name: 'twitter:image', content: href },
      { tag: 'meta', name: 'twitter:image:alt', content: image.alt },
    );
  } else tags.push({ tag: 'meta', name: 'twitter:card', content: 'summary' });
  return tags;
}
