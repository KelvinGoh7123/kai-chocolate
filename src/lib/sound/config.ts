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
 */
export type SoundDesign = 'v218' | 'v217-a' | 'v217-b' | 'v217-c' | 'v216' | 'off';

export const SOUND_DESIGN: SoundDesign = 'v218';
