import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';

import { OpenLoopIcon, PathIcon, SelfIcon, SproutIcon } from './focus-icons';
import { SmsConsent } from './sms-consent';
import { SunMark } from './sun-mark';

import { ConsultationForm, Experience } from '../experience';

// About, My Approach, Fees & Insurance and FAQ come back as their own pages.
// Their sections are kept, ready to use, in page-sections.tsx.
const nav = [
  ['Home', '#main-content'],
  ['Areas of Focus', '#treatments'],
  ['Services', '#services'],
  ['Contact', '#consultation'],
];

const focusAreas = [
  'Anxiety and depression',
  'Complex trauma and PTSD',
  'OCD and intrusive thought patterns',
  'Identity development and exploration',
  'Relationship challenges, endings, and disconnection',
  'Major life transitions and adjustment',
  'Substance use and recovery',
];

export function Home() {
  return (
    <main className="site sunlit">
      <Experience />
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-nav">
        <a className="site-brand" href="#main-content" aria-label="Aligned Within home">
          <span className="site-brand__mark">
            <SunMark title="Aligned Within" />
          </span>
          <span><b>Aligned Within</b><small>Ellie Wheeler, Psy.D.</small></span>
        </a>
        <nav aria-label="Primary navigation">
          {nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <a className="button button--primary button--small" href="#consultation">Free consultation</a>
      </header>

      <section className="sunlit-hero sunlit-hero--portrait" id="main-content">
        <div className="sunlit-hero__wash" aria-hidden="true" />
        <div className="sunlit-hero__ghost" aria-hidden="true"><SunMark /></div>
        <div className="sunlit-hero__copy">
          <p className="eyebrow hero-line hero-line--1">Clinical psychology · San Diego, California</p>
          <h1>
            <span className="hero-line hero-line--2">Do you feel like something</span>
            <span className="hero-line hero-line--3">in your life is <em>out of alignment?</em></span>
          </h1>
          <p className="hero-intro hero-line hero-line--4">
            You may know something needs to change without knowing where to begin.
            Therapy can be a place to listen inward, understand what shaped you, and move toward a life that feels more fully your own.
          </p>
          <div className="hero-actions hero-line hero-line--4">
            <a className="button button--primary" href="#consultation">Free consultation <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#treatments">Explore how I can help <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className="hero-portrait">
          <Image
            src="/ellie/ellie-hero-1300.jpg"
            alt="Ellie Wheeler, Psy.D., smiling in her San Diego therapy office"
            width={1300}
            height={1997}
            sizes="(max-width: 780px) 82vw, 38vw"
            priority
          />
          <figcaption className="hero-portrait__id">
            <b>Dr. Ellie Wheeler</b>
            <span>Clinical Psychologist</span>
          </figcaption>
        </figure>
      </section>

      <section className="intro-statement section-pad" data-reveal>
        <p className="eyebrow">A place to realign</p>
        <h2>You don’t need to become someone new.<br />You may need room to hear yourself again.</h2>
        <p>As a San Diego psychologist, Ellie offers thoughtful, collaborative therapy for the moments when old ways of coping no longer fit, and something more honest is asking to emerge.</p>
      </section>

      <section className="sunlit-treatments section-pad" id="treatments">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Areas of focus</p>
          <h2>Support for what feels<br /><em>tender, stuck, or changing.</em></h2>
          <p>We can begin with what is most present. You do not need a perfect explanation for what you are feeling.</p>
        </div>
        <div className="mb-20 grid gap-6 border-t border-line-soft pt-10 md:grid-cols-[.65fr_2.3fr] md:gap-[5vw]" data-reveal>
          <h3 className="m-0 font-body text-xs font-semibold uppercase tracking-[.14em] text-ink">What I help with</h3>
          <ul className="m-0 grid list-none gap-x-10 gap-y-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area) => (
              <li
                key={area}
                className="relative pl-6 text-[17px] leading-normal text-ink-soft before:absolute before:top-[.55em] before:left-0 before:size-[7px] before:rounded-full before:border before:border-gold before:content-['']"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
        <div className="treatment-list">
          <article data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
            <span className="treatment-icon"><SproutIcon className="size-10" /></span>
            <h3>Trauma &amp; Healing</h3>
            <p>Trauma can leave you braced for danger, whether it came from one experience or unfolded over time. Trauma therapy offers a steady place to understand these patterns, build a sense of safety, and reconnect with parts of yourself that had to go quiet.</p>
            <a href="#consultation">Learn about trauma therapy <span aria-hidden="true">↗</span></a>
          </article>
          <article data-reveal style={{ '--delay': '90ms' } as React.CSSProperties}>
            <span className="treatment-icon"><OpenLoopIcon className="size-10" /></span>
            <h3>OCD</h3>
            <p>Intrusive thoughts and compulsions can make your world feel painfully small. OCD therapy helps you relate differently to uncertainty, loosen the cycle, and make more room for the life you value.</p>
            <a href="#consultation">Ask about OCD therapy <span aria-hidden="true">↗</span></a>
          </article>
          <article data-reveal style={{ '--delay': '180ms' } as React.CSSProperties}>
            <span className="treatment-icon"><SelfIcon className="size-10" /></span>
            <h3>Identity &amp; Self-Discovery</h3>
            <p>Sometimes the roles, expectations, and identities we’ve carried can make it difficult to know what truly feels like you. Together, we can explore your identity, including gender, sexuality, values, and purpose, with curiosity and create a life that feels more authentic to who you are.</p>
            <a href="#consultation">Begin the conversation <span aria-hidden="true">↗</span></a>
          </article>
          <article data-reveal style={{ '--delay': '270ms' } as React.CSSProperties}>
            <span className="treatment-icon"><PathIcon className="size-10" /></span>
            <h3>Life Transitions &amp; Adjustment</h3>
            <p>Relationship endings, disconnection, recovery, starting college, graduate school, or university, and other major changes can unsettle your sense of self. Therapy creates space to grieve what is ending, find your footing, and move forward by your own values.</p>
            <a href="#consultation">Find support through change <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>

      <section className="sunlit-services section-pad" id="services">
        <div className="services-photo" data-reveal>
          <Image
            src="/images/poppies-1122.jpg"
            alt="California poppies on a sunlit coastal hillside"
            fill
            sizes="(max-width: 780px) 100vw, 40vw"
            className="object-cover object-center"
          />
          <div className="image-label">San Diego · California</div>
        </div>
        <div className="services-copy" data-reveal>
          <p className="eyebrow">Services</p>
          <h2>Therapy that meets you where you are.</h2>
          <p className="mb-11 max-w-[560px] text-[17px] text-paper/85">Located in Bay Park, I offer in-person psychotherapy to individuals in San Diego and surrounding communities, including La Jolla, Clairemont, Mission Valley, College Area, Kearny Mesa, University City, Hillcrest, and Pacific Beach.</p>
          <div className="service-row"><span>01</span><div><h3>Individual therapy</h3><p>One-to-one psychotherapy shaped around your needs, pace, and hopes for change.</p></div></div>
          <div className="service-row"><span>02</span><div><h3>In-person in Bay Park</h3><p>A private, calming office at 4305 Gesner St, San Diego, CA 92117.</p></div></div>
          <div className="service-row"><span>03</span><div><h3>Telehealth across California</h3><p>Secure video sessions for clients located anywhere in California.</p></div></div>
        </div>
      </section>

      <section className="sunlit-consult section-pad" id="consultation">
        <div className="consult-heading" data-reveal>
          <p className="eyebrow">A gentle first step</p>
          <h2>Let’s see if this<br />feels like a fit.</h2>
          <p>A free consultation is a brief, low-pressure conversation. You can share what brings you here, ask questions about therapy, and get a sense of what it might be like to work together.</p>
          <div className="consult-reassurance"><SunMark /><span>No commitment.<br />Just a human conversation.</span></div>
        </div>
        <div data-reveal>
          <ConsultationForm />
          <p className="consult-phone">Prefer to talk? Call <a href="tel:+16193049955">(619) 304-9955</a>.</p>
          <SmsConsent className="sms-consent--form" />
        </div>
      </section>

      <footer className="sunlit-footer" id="footer">
        <div className="footer-brand"><SunMark /><h2>Aligned Within</h2><p>Ellie Wheeler, Psy.D.<br />Clinical Psychologist</p></div>
        <div><p className="footer-label">Practice</p><a href="#treatments">Areas of Focus</a><a href="#services">Services</a></div>
        <div><p className="footer-label">Visit</p><p>4305 Gesner St<br />San Diego, CA 92117</p><p>Telehealth throughout California</p><a href="tel:+16193049955">(619) 304-9955</a></div>
        <div><p className="footer-label">Begin</p><a href="#consultation">Free consultation</a></div>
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
    </main>
  );
}
