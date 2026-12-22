import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { pillarsCopy } from "@/config/copy";
import { pillars } from "@/config/event";

/** Drums from bottom to top. Each one is lowered onto the one below it. */
const drums = [102.8, 77.4, 52];

/**
 * A small Roman column that is built when it scrolls into view: the base appears, three
 * drums are stacked on it, the fluting is carved, the capital lands, the arch is drawn and
 * the keystone lights up (styles: .pillar-* in globals.css).
 */
function PillarGraphic({ id }: { id: string }) {
  const fill = `pillar-fill-${id}`;
  return (
    <svg
      viewBox="0 0 56 140"
      aria-hidden="true"
      focusable="false"
      className="pillar h-40 w-16 shrink-0 overflow-visible"
    >
      <defs>
        <linearGradient
          id={fill}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="16"
          x2="0"
          y2="139"
        >
          <stop offset="0" stopColor="var(--turquoise)" />
          <stop offset="0.45" stopColor="var(--rwth)" />
          <stop offset="1" stopColor="#0b3d91" />
        </linearGradient>
      </defs>
      <g className="pillar-base" fill={`url(#${fill})`}>
        <rect x="10" y="128" width="36" height="5" rx="1" />
        <rect x="6" y="133" width="44" height="6" rx="1.5" />
      </g>
      {drums.map((y, step) => (
        <rect
          key={y}
          className="pillar-drum"
          style={{ "--step": step } as React.CSSProperties}
          x="14"
          y={y}
          width="28"
          height="25.2"
          fill={`url(#${fill})`}
        />
      ))}
      <path
        className="pillar-flutes"
        d="M21 127V53M28 127V53M35 127V53"
        pathLength={1}
        fill="none"
        stroke="var(--rwth-25)"
        strokeWidth="1.5"
      />
      <g className="pillar-capital" fill={`url(#${fill})`}>
        <rect x="8" y="40" width="40" height="7" rx="1.5" />
        <rect x="12" y="47" width="32" height="5" rx="1" />
      </g>
      <path
        className="pillar-arch"
        d="M4 40 A24 24 0 0 1 52 40"
        pathLength={1}
        fill="none"
        stroke={`url(#${fill})`}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        className="pillar-keystone"
        cx="28"
        cy="16"
        r="4"
        fill="var(--turquoise)"
      />
    </svg>
  );
}

export function PillarsSection() {
  return (
    <section aria-labelledby="pillars-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          id="pillars-heading"
          eyebrow={pillarsCopy.eyebrow}
          title={pillarsCopy.title}
        />
        <ol className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {pillars.map((pillar, index) => (
            <li
              key={pillar.index}
              style={{ "--order": index % 2 } as React.CSSProperties}
            >
              <Reveal className="pillar-card group flex gap-6 border-t border-foreground/15 pt-6">
                <PillarGraphic id={pillar.index} />
                <div className="pillar-text">
                  <span className="inline-block font-serif text-3xl text-eyebrow transition-transform duration-300 group-hover:translate-x-1">
                    {pillar.index}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
