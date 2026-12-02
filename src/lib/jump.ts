"use client";

/**
 * Tiny event bus for menu jumps. A jump is a 1.6 s programmatic scroll across the whole page, and
 * anything expensive that happens to fly past the viewport during it is wasted work: a trace of a
 * jump to the process section showed the 3D scene drawing frames of 52-125 ms as it swept by.
 */
let jumping = false;
const listeners = new Set<(v: boolean) => void>();

export const isJumping = () => jumping;

export function setJumping(v: boolean) {
  if (jumping === v) return;
  jumping = v;
  listeners.forEach((fn) => fn(v));
}

export function onJump(fn: (v: boolean) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
