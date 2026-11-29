/*
 * KAI V2.16 — The Sound of Midnight: the cue bus.
 *
 * The film, the motion runtime and the Tasting Ritual announce story moments here; nothing
 * listens unless the visitor has turned sound on (see SoundControl.svelte), so announcing a
 * cue costs one event and never plays anything by itself.
 */
export type CueName =
  'philosophy' | 'geometry' | 'snap' | 'taste' | 'liquid' | 'engrave' | 'resolve';
export type CueDetail = { name: CueName; index?: number; open?: boolean };

export const CUE_EVENT = 'kai:cue';

export function cue(name: CueName, detail: Omit<CueDetail, 'name'> = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<CueDetail>(CUE_EVENT, { detail: { name, ...detail } }));
}
