import Image from "next/image";

import { partnerBandCopy } from "@/config/copy";
import { partnerLogos, type PartnerLogo } from "@/config/partners";

/** Generic mark for entries without a real logo yet: a different simple shape per entry. */
function PlaceholderMark({ index }: { index: number }) {
  const shapes = [
    <circle key="c" cx="14" cy="14" r="11" />,
    <rect key="r" x="3" y="3" width="22" height="22" rx="4" />,
    <path key="t" d="M14 2 26 25H2Z" />,
    <path key="d" d="M14 1 27 14 14 27 1 14Z" />,
  ];
  return (
    <svg viewBox="0 0 28 28" className="size-7 fill-rwth-50" aria-hidden="true">
      {shapes[index % shapes.length]}
    </svg>
  );
}

function LogoItem({ logo, index }: { logo: PartnerLogo; index: number }) {
  return (
    <li className="mx-4 flex h-16 w-48 shrink-0 items-center justify-center gap-3 rounded-lg border border-foreground/10 surface bg-white/85 px-4 text-muted-foreground transition-colors hover:border-rwth-50 hover:text-foreground">
      {logo.src ? (
        <Image
          src={logo.src}
          alt={logo.name}
          width={logo.width ?? 120}
          height={logo.height ?? 40}
          className="max-h-9 w-auto"
        />
      ) : (
        <>
          <PlaceholderMark index={index} />
          <span className="text-sm font-medium tracking-wide">{logo.name}</span>
        </>
      )}
    </li>
  );
}

/** Moving band of partner logos. The second copy is hidden from assistive technology. */
export function PartnerBand() {
  return (
    <section
      aria-label={partnerBandCopy.label}
      className="border-y border-foreground/10 py-10"
    >
      <p className="mb-6 text-center text-sm font-medium tracking-wide text-link">
        {partnerBandCopy.label}
      </p>
      <div className="marquee">
        <div className="marquee-track">
          <ul className="flex">
            {partnerLogos.map((logo, i) => (
              <LogoItem key={logo.name} logo={logo} index={i} />
            ))}
          </ul>
          <ul className="flex" aria-hidden="true">
            {partnerLogos.map((logo, i) => (
              <LogoItem key={logo.name} logo={logo} index={i} />
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-5 text-center text-xs text-muted-foreground">
        {partnerBandCopy.note}
      </p>
    </section>
  );
}
