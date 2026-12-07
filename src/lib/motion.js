export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function prefersFinePointer() {
  return window.matchMedia('(pointer: fine)').matches
}
