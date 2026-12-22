import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { pillarsCopy } from "@/config/copy";
import { pillars } from "@/config/event";

/**
 * A small Roman column with an arch. On scroll the arch is drawn, the shaft rises from
 * its base and the capital settles on top (styles: .pillar-* in globals.css).
 */
function PillarGraphic({ order }: { order: number }) {
  return (
    <svg
      viewBox="0 0 56 140"
      aria-hidden="true"
      focusable="false"
      className="pillar h-32 w-14 shrink-0 overflow-visible"
      style={{ "--order": order } as React.CSSProperties}
    >
      <path
        className="pillar-arch"
        d="M4 40 A24 24 0 0 1 52 40"
        pathLength={1}
        fill="none"
        stroke="var(--rwth-50)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g className="pillar-shaft">
        <rect x="14" y="52" width="28" height="76" fill="var(--rwth)" />
        <path
          d="M21 52v76M28 52v76M35 52v76"
          stroke="var(--rwth-50)"
          strokeWidth="1.5"
        />
      </g>
      <g className="pillar-capital">
        <rect x="8" y="40" width="40" height="7" rx="1.5" fill="var(--rwth-50)" />
        <rect x="12" y="47" width="32" height="5" rx="1" fill="var(--rwth-50)" />
      </g>
      <g className="pillar-base">
        <rect x="10" y="128" width="36" height="5" rx="1" fill="var(--rwth-50)" />
        <rect x="6" y="133" width="44" height="6" rx="1.5" fill="var(--rwth-50)" />
      </g>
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
        <Reveal className="pillar-group mt-12">
          <ol className="grid gap-x-12 gap-y-12 md:grid-cols-2">
            {pillars.map((pillar, index) => (
              <li
                key={pillar.index}
                className="pillar-card group flex gap-6 border-t border-foreground/15 pt-6"
              >
                <PillarGraphic order={index} />
                <div>
                  <span className="inline-block font-serif text-3xl text-petrol transition-transform duration-300 group-hover:translate-x-1">
                    {pillar.index}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
