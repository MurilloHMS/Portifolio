/** True when the person asked the system for less motion: then things only fade. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** True with a mouse or trackpad. Effects that follow the pointer make no sense on touch. */
export function hasFinePointer(): boolean {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}
