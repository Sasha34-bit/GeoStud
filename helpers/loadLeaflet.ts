type LeafletModule = typeof import("leaflet");
type ReactLeafletModule = typeof import("react-leaflet");

let leafletPromise: Promise<{ L: LeafletModule; rl: ReactLeafletModule }> | null = null;

const ensureAnimationFrame = () => {
  if (typeof window === "undefined") return;
  if (typeof window.requestAnimationFrame !== "function") {
    window.requestAnimationFrame = (callback) => window.setTimeout(callback, 1000 / 60);
  }
  if (typeof window.cancelAnimationFrame !== "function") {
    window.cancelAnimationFrame = (handle) => window.clearTimeout(handle);
  }
};

export const loadLeaflet = async () => {
  if (typeof window === "undefined") return null;
  if (!leafletPromise) {
    ensureAnimationFrame();
    leafletPromise = Promise.all([import("leaflet"), import("react-leaflet")]).then(([leafletModule, rl]) => {
      const L = (leafletModule as LeafletModule & { default?: LeafletModule }).default ?? leafletModule;
      return { L, rl };
    });
  }
  return leafletPromise;
};
