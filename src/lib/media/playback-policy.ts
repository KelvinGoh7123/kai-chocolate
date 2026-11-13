/** User intent is independent of automatic page/intersection suspension. */
export interface PlaybackPolicy {
  reducedMotion: boolean;
  visible: boolean;
  inView: boolean;
  userPaused: boolean;
  ended: boolean;
  failed: boolean;
}
export function shouldPlay(policy: PlaybackPolicy): boolean {
  return (
    !policy.reducedMotion &&
    policy.visible &&
    policy.inView &&
    !policy.userPaused &&
    !policy.ended &&
    !policy.failed
  );
}
