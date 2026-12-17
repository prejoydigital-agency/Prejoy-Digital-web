/**
 * Global "a video modal is open" flag.
 *
 * While a client-review video plays, every background animation on the page
 * (marquee rAF loops, CSS marquees, Lenis smooth scroll) is paused. Those
 * loops otherwise keep writing transforms every frame and starve the video
 * decoder, which is what makes playback look laggy / stuttery.
 *
 * The flag is exposed as a tiny external store so any component can read it
 * without prop drilling, and as a plain function for imperative rAF loops
 * that must not re-subscribe.
 */
import { useSyncExternalStore } from "react";

let active = false;
const listeners = new Set<(open: boolean) => void>();

export function isVideoModalActive(): boolean {
  return active;
}

export function setVideoModalActive(next: boolean): void {
  if (active === next) return;
  active = next;

  if (typeof document !== "undefined") {
    // Freezes CSS-driven animations (marquees, pulses) via styles.css.
    document.documentElement.classList.toggle("video-modal-open", next);
  }

  listeners.forEach((listener) => listener(next));
}

export function subscribeVideoModal(listener: (open: boolean) => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useVideoModalActive(): boolean {
  return useSyncExternalStore(subscribeVideoModal, isVideoModalActive, () => false);
}
