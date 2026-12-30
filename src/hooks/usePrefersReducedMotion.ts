import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
    const media = window.matchMedia(QUERY);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
};

const getSnapshot = () => window.matchMedia(QUERY).matches;

/** True when the visitor asked the OS to minimise animation. */
export const usePrefersReducedMotion = () => useSyncExternalStore(subscribe, getSnapshot, () => false);
