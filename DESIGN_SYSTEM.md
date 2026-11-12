# KAI Chocolate design foundation

Brand: KAI Chocolate. Product: Midnight Caramel. Tagline: Crafted for the Moment.

## Intent

A sophisticated, cinematic, minimalist editorial presentation. Product photography should carry the eventual story: geometric chocolate, caramel break, liquid transition, finished-product reveal. Phase 0 contains only a small application shell, not these finished sections.

## Color tokens

- Espresso: `#160A07`, primary background.
- Cocoa: `#613621`, secondary surfaces.
- Copper: `#C67C48`, restrained emphasis and focus accents.
- Cream: `#F5E6D3`, primary reading color.

Calculated WCAG solid-color contrast: cream/espresso 15.86:1; copper/espresso 5.90:1; cream/cocoa 8.33:1; copper/cocoa 3.10:1; cream/copper 2.69:1. Do not use the latter two pairings for normal-size text. Future text over imagery needs its own checks.

## Typography strategy

Phase 0 uses Georgia/Times serif display fallbacks and a system sans-serif reading stack, with no external font request or font binary. An editorial serif plus restrained sans-serif is the proposed long-term pairing. Open-license candidates require license inspection and browser suitability testing before any font assets are added; no candidate is approved merely by being listed here.

Selected candidates: Cormorant Garamond for display and Manrope for reading. Their upstream license files were checked on 2026-11-12; both state SIL Open Font License 1.1. Keep the copyright notice and license alongside any later redistributed files. Suitability testing of these actual fonts is deferred; Phase 0 tests the system fallbacks only and adds no font assets.

- Cormorant license: https://raw.githubusercontent.com/google/fonts/main/ofl/cormorantgaramond/OFL.txt
- Manrope license: https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/OFL.txt

Use fluid display sizing, 16px minimum body size, comfortable line height, and bounded reading measures. Reserve uppercase tracking for the existing brand wordmark, not long passages.

## Layout and interaction

Use shared responsive gutters, a bounded content width, generous spacing, semantic landmarks, one clear h1, visible keyboard focus, and comfortable touch targets. Preserve content at 320px widths and browser zoom. Avoid storefront navigation, product cards, checkout controls, decorative motion, and preloader gates.

Respect reduced-motion preferences. No animation is required or implemented in Phase 0. Future GSAP work must be a client-only enhancement with cleanup and static readable fallbacks.

## Future media components

Keep CinematicVideo, CinematicOverlay, and playback controls separate. Source selection belongs in typed media configuration. No video component or overlay is implemented in Phase 0.
