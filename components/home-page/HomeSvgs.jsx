// Small decorative inline SVGs for the home page. Palette: sky + slate only.

const TOKENS = ["agar", "dohrao", "{ }"];

export const HeroOrbit = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 800 800"
    className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[min(130vw,820px)] w-[min(130vw,820px)] -translate-x-1/2 -translate-y-1/2 text-sky-500/15"
  >
    <g className="origin-center motion-safe:animate-spin [animation-duration:90s]" style={{ transformOrigin: "400px 400px" }}>
      <ellipse cx="400" cy="400" rx="380" ry="250" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 10" />
      <ellipse cx="400" cy="400" rx="270" ry="170" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 8" />
      <text x="400" y="154" textAnchor="middle" fontSize="20" fill="currentColor" className="font-code">{TOKENS[0]}</text>
      <text x="400" y="662" textAnchor="middle" fontSize="20" fill="currentColor" className="font-code">{TOKENS[1]}</text>
      <text x="130" y="406" textAnchor="middle" fontSize="20" fill="currentColor" className="font-code">{TOKENS[2]}</text>
      <circle cx="780" cy="400" r="5" fill="currentColor" />
    </g>
  </svg>
);

export const BridgeDivider = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1200 60"
    preserveAspectRatio="none"
    className="pointer-events-none relative z-10 h-12 w-full text-sky-500/30"
  >
    <path d="M0 30 C150 0 300 60 450 30 S 600 30 600 30 S 750 0 900 30 S 1050 60 1200 30" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    <circle cx="600" cy="30" r="6" fill="#0f172a" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
  </svg>
);

const GLYPHS = {
  code: "M15 12l-8 8 8 8M25 12l8 8-8 8",
  bolt: "M22 6L10 22h9l-2 12 13-17h-9z",
  terminal: "M8 10h24v20H8zM13 17l5 4-5 4M21 26h6",
  spark: "M20 6l3 11 11 3-11 3-3 11-3-11-11-3 11-3z",
  chip: "M12 12h16v16H12zM17 17h6v6h-6zM16 6v6M24 6v6M16 28v6M24 28v6M6 16h6M6 24h6M28 16h6M28 24h6",
  shield: "M20 6l12 4v10c0 8-5 12-12 15C13 32 8 28 8 20V10z",
};

export const FeatureGlyph = ({ name }) => (
  <svg aria-hidden="true" viewBox="0 0 40 40" className="h-10 w-10 text-sky-400">
    <path d={GLYPHS[name]} fill="rgb(14 165 233 / 0.2)" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Faint dot grid tucked into a card corner.
export const CornerDots = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" className="pointer-events-none absolute right-3 top-3 h-12 w-12 text-sky-400 opacity-[0.08]">
    {[6, 18, 30, 42].flatMap((x) => [6, 18, 30, 42].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="currentColor" />))}
  </svg>
);

export const CtaRocket = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 120 80"
    className="pointer-events-none mx-auto mb-4 h-16 w-24 text-sky-400"
  >
    <path d="M6 70 Q 30 10 76 28" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 7" />
    <g transform="translate(78 28) rotate(40)">
      <path d="M0 -20 C8 -12 8 4 5 12 H-5 C-8 4 -8 -12 0 -20Z" fill="rgb(14 165 233 / 0.2)" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <circle cx="0" cy="-4" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M-5 8 L-10 15 L-5 13M5 8 L10 15 L5 13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </g>
  </svg>
);
