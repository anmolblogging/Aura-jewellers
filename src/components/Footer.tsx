import { CircleLink } from "./CircleLink";
import { SALON_INFO, enquireHref } from "@/lib/aura-data";
import { Wordmark } from "./diamond/Ornaments";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/#shop" },
  { label: "Diamond Guide", href: "/#four-cs" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-[22px] w-[22px]" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" className="h-[22px] w-[22px]" aria-hidden="true">
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4l-4.5 1.1Z" />
      <path d="M9 8.6c0-.5.4-.9.8-.9h.6l1 2.2-.8.9c.5 1.1 1.4 2 2.6 2.6l.9-.8 2.2 1v.6c0 .5-.4.9-.9.9A6.6 6.6 0 0 1 9 8.6Z" />
    </svg>
  );
}

const SHAPES = ["Round", "Oval", "Emerald", "Pear", "Cushion", "Princess"];

/**
 * Emerald footer: an invitation to find a diamond, then the wordmark, the
 * pages, the diamond shapes, the salon and the ways to reach the house.
 */
export function Footer() {
  return (
    <footer className="mt-auto bg-[var(--emerald)] text-[var(--ivory)]">
      <div className="container-wide gutter">
        {/* The invitation */}
        <div className="flex flex-col gap-8 border-b border-[var(--gold-soft)]/30 py-14 md:flex-row md:items-end md:justify-between md:py-20">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--gold-soft)]">Private consultations</p>
            <p className="mt-4 max-w-[18ch] font-serif-display text-[clamp(36px,4vw,58px)] font-medium leading-[1.05]">
              Find the diamond that is unmistakably yours.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={enquireHref("a diamond consultation")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-3 bg-[var(--gold-soft)] px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--emerald)] transition-colors duration-500 hover:bg-[var(--ivory)]"
            >
              <WhatsAppIcon /> Ask on WhatsApp
            </a>
            <CircleLink
              href="/contact"
              className="inline-flex h-12 items-center border border-[var(--gold-soft)] px-6 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-500 hover:bg-[var(--gold-soft)] hover:text-[var(--emerald)]"
            >
              Book a viewing
            </CircleLink>
          </div>
        </div>

        {/* The house */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 md:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
          <div className="flex flex-col items-start gap-5">
            <CircleLink href="/" aria-label="Ambar House Diamonds & Gemstones, home">
              <Wordmark tone="light" size="lg" />
            </CircleLink>
            <p className="max-w-[30ch] text-[15px] leading-[1.6] text-[var(--ivory)]/70">
              The diamond house of Ambar House: diamonds and coloured gemstones, set by hand in Dubai.
            </p>
            <div className="flex items-center gap-5">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="transition-colors hover:text-[var(--gold-soft)]">
                <InstagramIcon />
              </a>
              <a href={enquireHref()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="transition-colors hover:text-[var(--gold-soft)]">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <FooterColumn title="Explore">
            {LINKS.map((l) => (
              <li key={l.label}>
                <CircleLink href={l.href} className="transition-colors hover:text-[var(--gold-soft)]">
                  {l.label}
                </CircleLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Diamond shapes">
            {SHAPES.map((s) => (
              <li key={s}>
                <CircleLink href="/#shapes" className="transition-colors hover:text-[var(--gold-soft)]">
                  {s}
                </CircleLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="The salon">
            <li>{SALON_INFO.address}</li>
            <li className="text-[var(--ivory)]/70">{SALON_INFO.hours}</li>
            <li>
              <a href={SALON_INFO.phoneHref} className="transition-colors hover:text-[var(--gold-soft)]">
                {SALON_INFO.phone}
              </a>
            </li>
            <li>
              <a href={SALON_INFO.emailHref} className="transition-colors hover:text-[var(--gold-soft)]">
                {SALON_INFO.email}
              </a>
            </li>
          </FooterColumn>
        </div>

        <div className="flex flex-col items-center gap-2 border-t border-[var(--gold-soft)]/25 py-6 text-center text-[13px] text-[var(--ivory)]/60 md:flex-row md:justify-between md:text-left">
          <p>© {new Date().getFullYear()} Ambar House Diamonds &amp; Gemstones</p>
          <p>
            A sister house to{" "}
            <a href="https://ambarhouse.com" target="_blank" rel="noopener noreferrer" className="underline decoration-[var(--gold-soft)]/60 underline-offset-4 hover:text-[var(--ivory)]">
              Ambar House 22K Gold
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--gold-soft)]">{title}</p>
      <ul className="mt-5 space-y-3 text-[15px] leading-[1.5] text-[var(--ivory)]/90">{children}</ul>
    </div>
  );
}
