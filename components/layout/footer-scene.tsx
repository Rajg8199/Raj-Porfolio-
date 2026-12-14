/* Original, procedurally drawn misty forest for the contact footer. No photos.
   Deterministic (seeded) so server and client render the same SVG. */

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1600;
const H = 900;
const r1 = (n: number) => Math.round(n * 10) / 10;

/** A soft mountain ridge. */
function ridge(seed: number, base: number, amp: number) {
  const r = rng(seed);
  let d = `M0 ${H} L0 ${base}`;
  for (let x = 0; x <= W; x += 80) d += ` L${x} ${r1(base - amp * (0.4 + r() * 0.6) * Math.sin((x / W) * Math.PI * (1.2 + r() * 0.3)) - r() * 18)}`;
  return `${d} L${W} ${H} Z`;
}

/** A dense line of small conifers. */
function treeline(seed: number, base: number, min: number, max: number, step: number) {
  const r = rng(seed);
  let d = `M0 ${H} L0 ${base}`;
  for (let x = 0; x < W + step; x += step * (0.6 + r() * 0.8)) {
    const h = min + r() * (max - min);
    const w = step * (0.7 + r() * 0.6);
    d += ` L${r1(x)} ${r1(base - h * 0.18)} L${r1(x + w / 2)} ${r1(base - h)} L${r1(x + w)} ${r1(base - h * 0.18)}`;
  }
  return `${d} L${W} ${H} Z`;
}

/** One tall, tiered conifer. */
function conifer(seed: number, cx: number, base: number, h: number, w: number) {
  const r = rng(seed);
  const tiers = 9;
  const top = base - h;
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 1; i <= tiers; i++) {
    const y = top + (h * 0.88 * i) / tiers;
    const half = (w / 2) * (0.25 + (0.75 * i) / tiers) * (0.85 + r() * 0.3);
    const inner = half * 0.55;
    left.push(`L${r1(cx - half)} ${r1(y)} L${r1(cx - inner)} ${r1(y - h * 0.02)}`);
    right.unshift(`L${r1(cx + inner)} ${r1(y - h * 0.02)} L${r1(cx + half)} ${r1(y)}`);
  }
  return `M${cx} ${r1(top)} ${left.join(" ")} L${cx - 4} ${base} L${cx + 4} ${base} ${right.join(" ")} Z`;
}

export function FooterScene({ className }: { className?: string }) {
  const tall = [
    [1270, 760, 520, 150],
    [1395, 800, 640, 175],
    [1520, 770, 560, 160],
    [1180, 820, 380, 115],
  ];
  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="fs-fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d5dccd" stopOpacity="0" />
          <stop offset="0.5" stopColor="#d5dccd" stopOpacity="0.75" />
          <stop offset="1" stopColor="#d5dccd" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fs-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b221d" stopOpacity="0" />
          <stop offset="1" stopColor="#1b221d" stopOpacity="0.92" />
        </linearGradient>
        <filter id="fs-soft" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="fs-softer" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <path d={ridge(3, 430, 120)} fill="#a9b6a6" opacity="0.55" filter="url(#fs-softer)" />
      <rect x="0" y="330" width={W} height="220" fill="url(#fs-fog)" />
      <path d={treeline(7, 560, 40, 90, 26)} fill="#7d8c7c" opacity="0.7" filter="url(#fs-soft)" />
      <rect x="0" y="470" width={W} height="200" fill="url(#fs-fog)" opacity="0.8" />
      <path d={treeline(11, 680, 60, 130, 34)} fill="#4c5b4e" opacity="0.85" filter="url(#fs-soft)" />
      <rect x="0" y="600" width={W} height="160" fill="url(#fs-fog)" opacity="0.45" />
      {tall.map(([cx, base, h, w], i) => (
        <path key={i} d={conifer(20 + i, cx, base, h, w)} fill="#2a352d" opacity={i === 3 ? 0.7 : 0.92} filter={i === 3 ? "url(#fs-soft)" : undefined} />
      ))}
      <path d={treeline(17, 860, 70, 150, 40)} fill="#26302a" />
      <rect x="0" y="420" width={W} height="480" fill="url(#fs-dark)" />
    </svg>
  );
}

/** The RG monogram drawn as wavy horizontal lines (a mask over a line field). */
export function LineMark({ className }: { className?: string }) {
  const r = rng(42);
  const lines: string[] = [];
  for (let y = 0.6; y < 32; y += 0.62) {
    let d = `M-1 ${r1(y * 10) / 10}`;
    for (let x = 0; x < 34; x += 2) {
      const a = (r() - 0.5) * 0.5;
      d += ` Q${x + 1} ${Math.round((y + a) * 100) / 100} ${x + 2} ${Math.round(y * 100) / 100}`;
    }
    lines.push(d);
  }
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <defs>
        <mask id="lm-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
          <g stroke="#fff" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="16" cy="16" r="14.2" strokeWidth="3.4" />
            <path d="M9.4 22.6V9.6h4.7c2.4 0 3.9 1.3 3.9 3.4 0 2.1-1.5 3.4-3.9 3.4h-2.4M13.4 16.4l3.2 6.2" strokeWidth="3" />
            <path d="M24.2 12.2a4.4 4.4 0 1 0 .4 5.6h-3" strokeWidth="3" />
          </g>
        </mask>
      </defs>
      <g mask="url(#lm-mask)" stroke="currentColor" strokeWidth="0.16" fill="none" strokeLinecap="round">
        {lines.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
