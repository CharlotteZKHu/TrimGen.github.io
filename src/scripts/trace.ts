/**
 * Builds SVG paths that look like capillary-electrophoresis traces: a sum of
 * Gaussian peaks on a flat baseline. Used both at build time (Astro
 * components) and in the browser (interactive explorer).
 */
export type Peak = {
  /** Position along the x axis, 0–1. */
  x: number;
  /** Height, 0–1 of the plot height. */
  h: number;
  /** Peak width (sigma) as a fraction of the plot width. */
  w?: number;
};

export function tracePath(peaks: Peak[], width: number, height: number, opts: { samples?: number; pad?: number; noise?: number; seed?: number } = {}): string {
  const { samples = 240, pad = 4, noise = 0, seed = 1 } = opts;
  const rand = mulberry32(seed);
  const usable = height - pad;
  let d = '';
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    let y = 0;
    for (const p of peaks) {
      const s = p.w ?? 0.012;
      y += p.h * Math.exp(-((t - p.x) ** 2) / (2 * s * s));
    }
    if (noise) y += (rand() - 0.5) * noise;
    const px = (t * width).toFixed(1);
    const py = (height - Math.max(0, Math.min(1, y)) * usable).toFixed(1);
    d += (i === 0 ? 'M' : 'L') + px + ' ' + py;
  }
  return d;
}

export function sigmoidPath(width: number, height: number, mid: number, opts: { steep?: number; cycles?: number; plateau?: number; samples?: number } = {}): string {
  const { steep = 0.55, cycles = 40, plateau = 0.86, samples = 160 } = opts;
  let d = '';
  for (let i = 0; i <= samples; i++) {
    const c = (i / samples) * cycles;
    const y = plateau / (1 + Math.exp(-steep * (c - mid)));
    d += (i === 0 ? 'M' : 'L') + ((c / cycles) * width).toFixed(1) + ' ' + (height - y * height).toFixed(1);
  }
  return d;
}

function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
