import Link from 'next/link';
import Script from 'next/script';

import { SunMark } from './sun-mark';

import { Experience } from '../experience';

/**
 * Header, footer and closing consultation band shared by the homepage and the
 * content pages. Services is a homepage section, so its tab points at an
 * anchor on "/"; the rest are pages of their own.
 */
/**
 * The practice's contact form, hosted by SimplePractice. Enquiries can carry
 * health information, so they go straight into SimplePractice (covered by its
 * BAA with the practice) rather than through email on this site.
 */
export const CONTACT_URL = 'https://ellie-wheeler.clientsecure.me/contact-widget';

export const navItems = [
  { label: 'About', href: '/about' },
  { label: 'Areas of Focus', href: '/areas-of-focus' },
  { label: 'Services', href: '/#services' },
  { label: 'My Approach', href: '/my-approach' },
  { label: 'Fees & Insurance', href: '/fees' },
  { label: 'FAQ', href: '/faq' },
] as const;

export type NavHref = (typeof navItems)[number]['href'];

export function SiteHeader({ current }: { current?: NavHref }) {
  return (
    <header className="site-nav">
      <Link className="site-brand" href="/" aria-label="Aligned Within home">
        <span className="site-brand__mark">
          <SunMark title="Aligned Within" />
        </span>
        <span><b>Aligned Within</b><small>Ellie Wheeler, Psy.D.</small></span>
      </Link>
      <nav aria-label="Primary navigation">
        {navItems.map(({ label, href }) => (
          <Link key={href} href={href} aria-current={href === current ? 'page' : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <Link className="button button--primary button--small" href="/#consultation">Free consultation</Link>
    </header>
  );
}

/** Closing band on the content pages: one clear way to take the next step. */
export function ConsultCta() {
  return (
    <section className="section-pad grid gap-10 bg-gold py-24 md:grid-cols-[1.2fr_.8fr] md:items-end md:py-28">
      <div data-reveal>
        {/* Ink, not sage: sage on gold is 1.67:1, a known gap not to repeat. */}
        <p className="eyebrow text-ink">A gentle first step</p>
        <h2 className="mt-5 mb-5 font-display text-[clamp(40px,4.4vw,62px)] leading-[1.02] font-light tracking-[-.035em]">
          Let’s see if this feels like a fit.
        </h2>
        <p className="m-0 max-w-[520px] text-[17px]">
          A free consultation is a brief, low-pressure conversation, with no commitment.
        </p>
      </div>
      <div className="flex flex-col items-start gap-5 md:items-end" data-reveal>
        <a className="button button--dark" href={CONTACT_URL} target="_blank" rel="noopener noreferrer">
          Request a free consultation <span aria-hidden="true">↗</span>
        </a>
        <p className="m-0 text-[16px]">
          Prefer to talk? Call{' '}
          <a className="underline underline-offset-[3px]" href="tel:+16193049955">(619) 304-9955</a>.
        </p>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="sunlit-footer" id="footer">
      <div className="footer-brand">
        <SunMark />
        <h2>Aligned Within</h2>
        <p className="footer-tagline">Heal. Grow. Align.</p>
        <p>Ellie Wheeler, Psy.D.<br />Clinical Psychologist</p>
      </div>
      <div>
        <p className="footer-label">Practice</p>
        <Link href="/about">About</Link>
        <Link href="/areas-of-focus">Areas of Focus</Link>
        <Link href="/#services">Services</Link>
        <Link href="/my-approach">My Approach</Link>
      </div>
      <div><p className="footer-label">Visit</p><p>4305 Gesner St<br />San Diego, CA 92117</p><p>Telehealth throughout California</p><a href="tel:+16193049955">(619) 304-9955</a></div>
      <div>
        <p className="footer-label">Begin</p>
        <Link href="/#consultation">Free consultation</Link>
        <Link href="/fees">Fees &amp; Insurance</Link>
        <Link href="/faq">FAQ</Link>
      </div>
      <div className="footer-verify">
        {/* Professional verification provided by Psychology Today */}
        <a href="https://www.psychologytoday.com/profile/1817168" className="sx-verified-seal" />
        <Script
          id="psychology-today-seal"
          src="https://member.psychologytoday.com/verified-seal.js"
          strategy="lazyOnload"
          data-badge="10"
          data-id="1817168"
          data-code="aHR0cHM6Ly93d3cucHN5Y2hvbG9neXRvZGF5LmNvbS9hcGkvdmVyaWZpZWQtc2VhbC9zZWFscy8xMC9wcm9maWxlLzE4MTcxNjg/Y2FsbGJhY2s9c3hjYWxsYmFjaw=="
        />
      </div>
      <div className="footer-bottom"><span>© 2026 Aligned Within Psychology. All rights reserved.</span><span className="footer-legal-links"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></span><span>Therapy is not emergency care.</span></div>
    </footer>
  );
}

/** Frame for a content page: shared header, the page, the closing band, footer. */
export function PageShell({ current, children }: { current: NavHref; children: React.ReactNode }) {
  return (
    <main className="site sunlit">
      <Experience />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader current={current} />
      <div id="main-content">{children}</div>
      <ConsultCta />
      <SiteFooter />
    </main>
  );
}
