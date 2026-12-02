import Image from 'next/image';
import Link from 'next/link';

import { EarthIcon, FireIcon, WaterIcon, WindIcon } from './focus-icons';
import { CONTACT_URL, SiteFooter, SiteHeader } from './site-chrome';
import { SmsConsent } from './sms-consent';
import { SunMark } from './sun-mark';

import { Experience } from '../experience';

export function Home() {
  return (
    <main className="site sunlit">
      <Experience />
      <a className="skip-link" href="#main-content">Skip to content</a>

      <SiteHeader />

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
            You may be feeling lost, or know something needs to change without knowing where to begin.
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
        <p>As a San Diego psychologist, Ellie offers thoughtful, collaborative psychotherapy for the moments when old ways of coping no longer fit, and something more genuine is asking to emerge.</p>
      </section>

      <section className="sunlit-treatments section-pad" id="treatments">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Areas of focus</p>
          <h2>Support for what feels<br /><em>tender, stuck, or changing.</em></h2>
          <p>We can begin with what is most present. You do not need a perfect explanation for what you are feeling.</p>
        </div>
        <div className="treatment-list">
          <article data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
            <span className="treatment-icon"><EarthIcon className="size-10" /></span>
            <h3>Trauma &amp; Healing</h3>
            <p>Trauma can leave you braced for danger, whether it came from one experience or unfolded over time, as with complex trauma and childhood trauma. Trauma therapy offers a steady place to understand these patterns, build a sense of safety, and reconnect with parts of yourself that had to go quiet.</p>
            <a href="#consultation">Learn about trauma therapy <span aria-hidden="true">↗</span></a>
          </article>
          <article data-reveal style={{ '--delay': '90ms' } as React.CSSProperties}>
            <span className="treatment-icon"><WaterIcon className="size-10" /></span>
            <h3>OCD</h3>
            <p>Intrusive thoughts and compulsions can make your world feel painfully small. As an OCD therapist trained in ERP, I offer OCD treatment, including for relationship OCD (ROCD), that helps you relate differently to uncertainty, loosen the cycle, and make more room for the life you value.</p>
            <a href="#consultation">Ask about OCD therapy <span aria-hidden="true">↗</span></a>
          </article>
          <article data-reveal style={{ '--delay': '180ms' } as React.CSSProperties}>
            <span className="treatment-icon"><FireIcon className="size-10" /></span>
            <h3>Identity &amp; Self-Discovery</h3>
            <p>Sometimes the roles, expectations, and identities we’ve carried can make it difficult to know what truly feels like you. Together, we can explore your identity, including gender, sexuality, values, and purpose, with curiosity and create a life of greater authenticity, purpose, and belonging.</p>
            <a href="#consultation">Begin the conversation <span aria-hidden="true">↗</span></a>
          </article>
          <article data-reveal style={{ '--delay': '270ms' } as React.CSSProperties}>
            <span className="treatment-icon"><WindIcon className="size-10" /></span>
            <h3>Life Transitions &amp; Adjustment</h3>
            <p>Relationship endings, disconnection, recovery, starting college or graduate school, being a parent, and other life changes can leave you feeling uncertain and unsettle your sense of self. Therapy creates space to grieve what is ending, find your footing, and move forward by your own values.</p>
            <a href="#consultation">Find support through change <span aria-hidden="true">↗</span></a>
          </article>
        </div>
        <Link className="text-link text-link--rule mt-14" href="/areas-of-focus">
          See all areas of focus <span aria-hidden="true">↗</span>
        </Link>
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
          <div className="service-row"><span>02</span><div><h3>In-Person in San Diego, CA</h3><p>A private, calming office at 4305 Gesner St, San Diego, CA 92117.</p></div></div>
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
          <div className="border-y border-ink/30 py-10">
            <h3 className="m-0 mb-4 font-display text-[30px] leading-tight font-light">Send a secure message</h3>
            <p className="mb-8 max-w-[520px] text-[17px]">
              Share a little about what brings you here through my secure client portal. It takes a few minutes, your message comes straight to me, and I reply within 1 to 2 business days.
            </p>
            <a className="button button--dark" href={CONTACT_URL} target="_blank" rel="noopener noreferrer">
              Request a free consultation <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-4 mb-0 text-[14px] text-ink">
              Opens a private, HIPAA-compliant form from SimplePractice in a new tab.
            </p>
          </div>
          <p className="consult-phone">Prefer to talk? Call <a href="tel:+16193049955">(619) 304-9955</a>.</p>
          <SmsConsent className="sms-consent--form" />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
