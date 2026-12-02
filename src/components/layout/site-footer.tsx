import Image from "next/image";
import Link from "next/link";

import { BrandMark } from "@/components/shared/brand-mark";
import { Container } from "@/components/shared/container";
import { SpectrumRule } from "@/components/shared/spectrum-rule";
import { footerNavigation, legalNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { socialLinks } from "@/config/social";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/60 text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="size-9" />
            <p className="font-serif text-xl">{siteConfig.name}</p>
          </div>
          <SpectrumRule className="mt-5" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-rwth-10">
            Organised by the {siteConfig.organiser} ({siteConfig.organiserShort}) at{" "}
            {siteConfig.university}.
          </p>
          <p className="mt-3 text-sm text-rwth-25">{siteConfig.motto}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Image
              src="/images/logo-adsc.png"
              alt="Aachen Data Science Club logo"
              width={165}
              height={60}
              className="h-10 w-auto rounded-md"
            />
            <Image
              src="/images/logo-rwth.png"
              alt="RWTH Aachen University logo"
              width={362}
              height={130}
              className="h-10 w-auto rounded-md bg-white px-2 py-1"
            />
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-medium text-rwth-25">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-rwth-10 underline-offset-4 hover:text-white hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-medium text-rwth-25">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm text-rwth-10">
            {siteConfig.contactEmail ? (
              <li>
                <a
                  className="underline-offset-4 hover:text-white hover:underline"
                  href={`mailto:${siteConfig.contactEmail}`}
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
            ) : (
              <li>Contact details will be added soon.</li>
            )}
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  className="underline-offset-4 hover:text-white hover:underline"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-xs text-rwth-25">
          <p>
            © {siteConfig.organiser}. The event name, date and venue are not yet final.
          </p>
          <nav aria-label="Legal" className="flex gap-4">
            {legalNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="underline-offset-4 hover:text-white hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </footer>
  );
}
