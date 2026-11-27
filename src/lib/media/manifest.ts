import videoDerivatives from './video-derivatives.json' with { type: 'json' };
import imageDerivatives from './image-derivatives.json' with { type: 'json' };
import canonicalImageDerivatives from './canonical-image-derivatives.json' with { type: 'json' };
import suppliedImageDerivatives from './supplied-image-derivatives.json' with { type: 'json' };

/** Original metadata only. These filenames are never imports, public URLs, or build inputs. */
export interface MediaAsset {
  readonly id: string;
  readonly kind: 'image' | 'video' | 'audio';
  readonly original: {
    readonly filename: string;
    readonly format: 'PNG' | 'MP4' | 'MP3';
    readonly bytes: number;
    readonly sha256: string;
    readonly dimensions?: { readonly width: number; readonly height: number };
    readonly durationSeconds?: number;
  };
  readonly intendedUse: string;
  readonly futureDerivativeNames: readonly string[];
  readonly focalPosition: Readonly<Record<'desktop' | 'tablet' | 'mobile', string>> | null;
  readonly presentation: 'crop-review-required' | 'contain-preferred' | 'not-applicable';
  readonly licensing: {
    readonly status:
      | 'pending-provenance-review'
      | 'user-confirmed-not-independently-verified'
      | 'private-prototype-pending-review';
    readonly notes: string;
  };
  readonly publicBuildApproved: false;
  readonly performance: string;
}

export const mediaManifest = [
  {
    id: 'KAI-IMG-01',
    kind: 'image',
    original: {
      filename: 'KAI-IMG-01 — Master Product Reference.png',
      format: 'PNG',
      bytes: 2205004,
      sha256: 'D1C85E996709F3D939FF390D1825442CB5929590CF2AB4A2644682A5CE8FE6E9',
      dimensions: { width: 1672, height: 941 },
    },
    intendedUse: 'Visual reference and final ensemble reveal.',
    futureDerivativeNames: [
      'kai-master-480.webp',
      'kai-master-800.webp',
      'kai-master-1200.webp',
      'kai-master-1672.webp',
    ],
    focalPosition: { desktop: '50% 50%', tablet: '50% 50%', mobile: '48% 50%' },
    presentation: 'crop-review-required',
    licensing: {
      status: 'pending-provenance-review',
      notes: 'User-provided image; publication provenance not independently verified.',
    },
    publicBuildApproved: false,
    performance:
      'Generate responsive WebP only in an approved phase; do not upscale; reserve intrinsic dimensions.',
  },
  {
    id: 'KAI-IMG-02',
    kind: 'image',
    original: {
      filename: 'KAI-IMG-02 — Packaging Hero.png',
      format: 'PNG',
      bytes: 1932266,
      sha256: '9FDB52F4046ED741EBC3FC309AE38215E13318ED8504D32212C60A172C1AB247',
      dimensions: { width: 1672, height: 941 },
    },
    intendedUse: 'Packaging introduction and candidate loading poster.',
    futureDerivativeNames: [
      'kai-packaging-480.webp',
      'kai-packaging-800.webp',
      'kai-packaging-1200.webp',
      'kai-packaging-1672.webp',
    ],
    focalPosition: { desktop: '62% 50%', tablet: '62% 50%', mobile: '64% 50%' },
    presentation: 'crop-review-required',
    licensing: {
      status: 'pending-provenance-review',
      notes: 'User-provided image; check artwork continuity with IMG-01 before publication.',
    },
    publicBuildApproved: false,
    performance:
      'Future responsive poster should be lightweight and loaded before video; no PNG source import.',
  },
  {
    id: 'KAI-IMG-03',
    kind: 'image',
    original: {
      filename: 'KAI-IMG-03 — Whole Chocolate.png',
      format: 'PNG',
      bytes: 1974769,
      sha256: '6264CF87B32B761065C6771035F5C00323C8EDDAD3B0D2FAD5BF5F8C9295291E',
      dimensions: { width: 1672, height: 941 },
    },
    intendedUse: 'Geometric chocolate-bar study.',
    futureDerivativeNames: [
      'kai-whole-480.webp',
      'kai-whole-800.webp',
      'kai-whole-1200.webp',
      'kai-whole-1672.webp',
    ],
    focalPosition: { desktop: '58% 60%', tablet: '58% 60%', mobile: '58% 60%' },
    presentation: 'crop-review-required',
    licensing: {
      status: 'pending-provenance-review',
      notes: 'User-provided image; publication provenance not independently verified.',
    },
    publicBuildApproved: false,
    performance:
      'Future below-fold image should use responsive derivatives, lazy loading, and explicit dimensions.',
  },
  {
    id: 'KAI-IMG-04',
    kind: 'image',
    original: {
      filename: 'KAI-IMG-04 — Chocolate Break.png',
      format: 'PNG',
      bytes: 2076313,
      sha256: 'A339C576BB048FC3F8BEDAA56DF20C8CAC98D4F85DC16D58F6D1FF1DD0CA50E6',
      dimensions: { width: 1672, height: 941 },
    },
    intendedUse: 'Caramel and almond cross-section.',
    futureDerivativeNames: [
      'kai-break-480.webp',
      'kai-break-800.webp',
      'kai-break-1200.webp',
      'kai-break-1672.webp',
    ],
    focalPosition: { desktop: '50% 50%', tablet: '50% 50%', mobile: '52% 52%' },
    presentation: 'crop-review-required',
    licensing: {
      status: 'pending-provenance-review',
      notes: 'User-provided image; publication provenance not independently verified.',
    },
    publicBuildApproved: false,
    performance:
      'Protect the caramel bridge when reviewing responsive crops; explicit dimensions prevent layout shifts.',
  },
  {
    id: 'KAI-IMG-05',
    kind: 'image',
    original: {
      filename: 'KAI-IMG-05 — Liquid Chocolate Transition.png',
      format: 'PNG',
      bytes: 1781734,
      sha256: '6E85CFC0DA794CFEB2A90F523834CFDDFE01ECF2B7FED81A8898A7AF4C3480F7',
      dimensions: { width: 1672, height: 941 },
    },
    intendedUse: 'Liquid transition and chocolate texture.',
    futureDerivativeNames: [
      'kai-liquid-480.webp',
      'kai-liquid-800.webp',
      'kai-liquid-1200.webp',
      'kai-liquid-1672.webp',
    ],
    focalPosition: { desktop: '58% 50%', tablet: '60% 50%', mobile: '62% 50%' },
    presentation: 'crop-review-required',
    licensing: {
      status: 'pending-provenance-review',
      notes: 'User-provided image; publication provenance not independently verified.',
    },
    publicBuildApproved: false,
    performance:
      'Use a still fallback for future motion; lazy-load below-fold derivatives, never an oversized original.',
  },
  {
    id: 'KAI-FILM-01',
    kind: 'video',
    original: {
      filename: 'dreamina-2026-11-12-7449-The geometric dark chocolate bar slowly ....mp4',
      format: 'MP4',
      bytes: 51736214,
      sha256: '3F9C5835D22BA67724F8F1428EE3789CC42E663C4143335AD2AA19C2DF3FDDEC',
      dimensions: { width: 1248, height: 704 },
      durationSeconds: 20.184,
    },
    intendedUse: 'Cinematic hero, muted and played once, with static poster and final frame.',
    futureDerivativeNames: [
      'kai-midnight-desktop.mp4',
      'kai-midnight-mobile.mp4',
      'kai-film-poster.webp',
      'kai-film-final.webp',
    ],
    focalPosition: { desktop: '50% 50%', tablet: '50% 50%', mobile: '50% 50%' },
    presentation: 'contain-preferred',
    licensing: {
      status: 'user-confirmed-not-independently-verified',
      notes:
        'User confirms website presentation and CSS overlay concealment authorization. Preserve original watermark and bytes. No license document supplied; final implementation/publication checks remain.',
    },
    publicBuildApproved: false,
    performance:
      'Silent H.264 High L5.0; 485 frames, VFR ~24.03fps; ~20.5Mb/s; moov before mdat. Future targets: 1248x704 4-8MB desktop, 936x528 2-4MB mobile. Separate poster/final still and overlay components; reduced-motion still before video loading.',
  },
  {
    id: 'KAI-AUDIO-01',
    kind: 'audio',
    original: {
      filename: 'Refined Moments.mp3',
      format: 'MP3',
      bytes: 469719,
      sha256: 'EFDDD8D2C4B96E1DD9B7BA5B0F239ECC7304F3BB470BFB8ED1C46E3DB9C2FC16',
      durationSeconds: 20.04,
    },
    intendedUse: 'Private prototype soundtrack only; excluded from public builds.',
    futureDerivativeNames: [],
    focalPosition: null,
    presentation: 'not-applicable',
    licensing: {
      status: 'private-prototype-pending-review',
      notes:
        'Suno free-plan asset. No publication clearance; no public derivative and no automatic audio playback.',
    },
    publicBuildApproved: false,
    performance:
      'Stereo, 48kHz, VBR MPEG-1 Layer III. Do not request, preload, bundle, or copy into public assets.',
  },
] as const satisfies readonly MediaAsset[];

/**
 * KAI V2.10: five campaign photographs supplied by the user on 2026-11-27 and approved by them
 * for creative integration. Kept at the repository root beside the seven audited originals,
 * ignored by Git and never imported; only the WebP derivatives are published.
 */
export const suppliedPhotographs = [
  [
    'KAI-IMG-06',
    'KAI-IMG-06 — The Signature Break.png',
    2310137,
    '66FA55DE6E4AF71E4911A4F8774693309F74B53EC5E6C05BB2B65E057C585A7B',
    'signature-break',
  ],
  [
    'KAI-IMG-07',
    'KAI-IMG-07 — The Art of Detail.png',
    2003955,
    '944144F5E31D538B01318BF3B53314FD23D443AA9D58EE5E50168A938EAB70D9',
    'surface-macro',
  ],
  [
    'KAI-IMG-08',
    'KAI-IMG-08 — Beneath the Surface.png',
    2008307,
    'BA6A689A7513F9F7EF920F630D1CED9776EBCE37103D647B0C16B9662EB90CE3',
    'interior',
  ],
  [
    'KAI-IMG-09',
    'KAI-IMG-09 — The Midnight Ritual.png',
    2071365,
    '7C7F3A3E76A19F564722CD40218B70CAED91B79096197C7C3C87C436209E8F11',
    'ritual',
  ],
  [
    'KAI-IMG-10',
    'KAI-IMG-10 — Three Elements.png',
    2047425,
    '79CA177729B2BC5C9B044CC310F6C9D97285D940A4E2E526AA7A4E30A750FFD0',
    'elements',
  ],
].map(([id, filename, bytes, sha256, derivative]) => ({
  id: id as string,
  original: {
    filename: filename as string,
    format: 'PNG' as const,
    bytes: bytes as number,
    sha256: sha256 as string,
    dimensions: { width: 1672, height: 941 },
  },
  derivative: derivative as string,
  licensing: {
    status: 'pending-provenance-review' as const,
    notes:
      'Generated campaign photograph supplied and visually approved by the user; publication provenance not independently verified.',
  },
  publicBuildApproved: false as const,
}));

/** Deliberate WebP derivatives. No original metadata is used by the route. */
export const productImages = {
  canonicalWrapper: {
    sources: canonicalImageDerivatives['canonical-wrapper'],
    alt: 'Copper-lettered KAI Midnight Caramel wrapper with angular linework, standing on dark stone.',
    focal: '50% 50%',
  },
  canonicalBar: {
    sources: canonicalImageDerivatives['canonical-bar'],
    alt: 'An intact dark chocolate bar with eight diagonally scored panels and a KAI emboss.',
    focal: '50% 50%',
  },
  packaging: {
    sources: imageDerivatives.packaging,
    alt: 'Copper-lettered KAI Midnight Caramel packaging standing upright on a dark stone surface.',
    focal: '63% 50%',
  },
  whole: {
    sources: imageDerivatives.whole,
    alt: 'An unwrapped dark chocolate bar with angular, faceted segments catching warm light.',
    focal: '58% 60%',
  },
  break: {
    sources: imageDerivatives.break,
    alt: 'Two broken chocolate pieces reveal a bridge of caramel and roasted almonds inside.',
    focal: '50% 50%',
  },
  liquid: {
    sources: imageDerivatives.liquid,
    alt: 'A curling wave of glossy liquid chocolate with suspended droplets.',
    focal: '58% 50%',
  },
  master: {
    sources: imageDerivatives.master,
    alt: 'The complete KAI Midnight Caramel composition: packaging, geometric bar, caramel-filled pieces and almonds.',
    focal: '50% 50%',
  },
  // KAI V2.10 supplied photography.
  signatureBreak: {
    sources: suppliedImageDerivatives['signature-break'],
    alt: 'The KAI bar snapped in two on dark stone, golden caramel stretching between the pieces over roasted almonds, the KAI emboss on the upper piece.',
    focal: '50% 50%',
  },
  surfaceMacro: {
    sources: suppliedImageDerivatives['surface-macro'],
    alt: 'A close view across the bar’s surface: fine parallel engraving on the facets and KAI embossed on a smooth triangle, edged in copper light.',
    focal: '66% 58%',
  },
  interior: {
    sources: suppliedImageDerivatives.interior,
    alt: 'Inside one broken piece: a dark chocolate shell around glossy caramel and halved roasted almonds, caramel dripping onto the stone.',
    focal: '50% 55%',
  },
  ritual: {
    sources: suppliedImageDerivatives.ritual,
    alt: 'An evening table: the KAI Midnight Caramel wrapper beside a plate of broken pieces and an espresso, a hand reaching for a piece.',
    focal: '62% 50%',
  },
  elements: {
    sources: suppliedImageDerivatives.elements,
    alt: 'Three elements on dark stone: broken dark chocolate on the left, a ribbon of golden caramel pouring in the centre, roasted almonds on the right.',
    focal: '50% 55%',
  },
} as const;

export type ProductImageKey = keyof typeof productImages;

export function imageAttributes(image: ProductImageKey, base: string) {
  const sources = productImages[image].sources;
  const largest = sources[sources.length - 1]!;
  return {
    src: `${base}${largest.src}`,
    srcset: sources.map((source) => `${base}${source.src} ${source.width}w`).join(', '),
    width: largest.width,
    height: largest.height,
  };
}

/** Approved delivery copies only; publication rights remain a deployment gate. */
export const cinematicFilm = videoDerivatives;
