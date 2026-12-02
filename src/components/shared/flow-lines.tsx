/**
 * Decorative swoosh lines that sweep from left to right, echoing the logo.
 * Each curve has a faint base stroke and a bright streak that travels along it
 * (styles: .flow-line in globals.css). Hidden from assistive technology.
 */
const curves = [
  { d: "M-120 300 C 320 330, 820 150, 1560 70", dur: 9, delay: -1 },
  { d: "M-120 280 C 340 320, 840 130, 1560 40", dur: 11, delay: -4 },
  { d: "M-120 320 C 300 340, 800 180, 1560 110", dur: 8, delay: -6 },
  { d: "M-120 260 C 360 300, 860 110, 1560 10", dur: 12, delay: -2 },
  { d: "M-120 340 C 280 345, 780 210, 1560 150", dur: 10, delay: -7 },
  { d: "M-120 240 C 380 285, 880 95, 1560 -20", dur: 13, delay: -9 },
  { d: "M-120 355 C 260 350, 760 235, 1560 190", dur: 9.5, delay: -3 },
];

export function FlowLines({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 -60 1440 420"
      preserveAspectRatio="xMidYMax slice"
      style={{ overflow: "visible" }}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id="flow-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2d64ee" />
          <stop offset="0.55" stopColor="#3aa0ff" />
          <stop offset="1" stopColor="#19c3b0" />
        </linearGradient>
      </defs>
      {curves.map((curve) => (
        <g key={curve.d} fill="none" stroke="url(#flow-gradient)" strokeLinecap="round">
          <path d={curve.d} strokeWidth="1.2" opacity="0.28" />
          <path
            d={curve.d}
            pathLength={1980}
            strokeWidth="2.4"
            className="flow-line"
            style={
              {
                "--dur": `${curve.dur}s`,
                "--delay": `${curve.delay}s`,
              } as React.CSSProperties
            }
          />
        </g>
      ))}
    </svg>
  );
}
