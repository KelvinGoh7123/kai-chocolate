/*
 * KAI V2.17 — which sound design the site plays. One line to change, then rebuild:
 *
 *   'v218'    V2.18: direction C's score on organic instruments (bowed section, modal copper
 *             bell, plucked string). Provisional default, pending the owner's listening
 *   'v217-c'  Hybrid Luxury Soundscape (V2.17's default)
 *   'v217-a'  Cinematic Atmosphere
 *   'v217-b'  Organic Material and Sensory Texture
 *   'v216'    The Sound of Midnight, exactly as V2.16 shipped it (voices.ts)
 *   'off'     No sound at all: the control is not shown and no audio context is ever made
 *
 * Every design keeps the same rules (off by default, explicit control, cue restraint).
 *
 * Phase 4E: for the owner's comparison a build may choose the design without editing this
 * file, as KAI_SOUND=v218 (direction D), KAI_SOUND=v217-c (direction C) or KAI_SOUND=off (a
 * silent release). vite.config.ts refuses any other value; unset, the line below decides.
 */
export type SoundDesign = 'v218' | 'v217-a' | 'v217-b' | 'v217-c' | 'v216' | 'off';

// Defined by vite.config.ts from KAI_SOUND; absent in unit tests and when unset.
declare const __KAI_SOUND__: SoundDesign | null | undefined;

export const SOUND_DESIGN: SoundDesign = typeof __KAI_SOUND__ === 'string' ? __KAI_SOUND__ : 'v218';
