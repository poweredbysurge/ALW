import Image from 'next/image';

/**
 * Sections taken off the homepage in December 2026, kept here so they can be
 * dropped into their own pages (My Approach, About, Fees & Insurance, FAQ).
 * Nothing renders these yet. Their styles are still in globals.css.
 *
 * The fee, insurance and FAQ edits requested at the same time are already
 * applied, so this is the current copy, not the old one.
 */

export function ApproachSection() {
  return (
    <section className="sunlit-modalities section-pad" id="modalities">
      <div className="modalities-intro" data-reveal>
        <p className="eyebrow">How I work</p>
        <h2>Depth and direction,<br />held together.</h2>
        <p>Therapy is tailored to you. Ellie integrates approaches that make room for your history, your values, and the concrete patterns keeping you from feeling aligned within.</p>
      </div>
      <div className="modality-cards">
        <article data-reveal>
          <i aria-hidden="true">1</i>
          <h3>Psychodynamic Therapy</h3>
          <p>We notice how earlier relationships and experiences live in the present, bringing the unseen into view so you can respond with greater freedom.</p>
          <span>Understand the roots</span>
        </article>
        <article data-reveal>
          <i aria-hidden="true">2</i>
          <h3>Acceptance & Commitment Therapy</h3>
          <p>ACT helps you make room for difficult inner experiences while choosing actions grounded in what matters most to you.</p>
          <span>Live by your values</span>
        </article>
        <article data-reveal>
          <i aria-hidden="true">3</i>
          <h3>Exposure & Response Prevention</h3>
          <p>ERP is a proven approach for OCD that helps you practice meeting uncertainty without returning to compulsions.</p>
          <span>Expand your life</span>
        </article>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="sunlit-about section-pad" id="about">
      <div className="about-portrait" data-reveal>
        <Image
          className="portrait-photo"
          src="/ellie/ellie-about-1200.jpg"
          alt="Ellie Wheeler, Psy.D., seated in her San Diego therapy office"
          width={1200}
          height={1804}
          sizes="(max-width: 780px) 100vw, 34vw"
        />
        <small>Clinical Psychologist · San Diego, CA</small>
      </div>
      <div className="about-copy" data-reveal>
        <p className="eyebrow">Meet Dr. Wheeler</p>
        <h2>Warm, curious,<br />and deeply attentive.</h2>
        <p className="about-lede">I believe you make sense in the context of what you have lived through.</p>
        <p>My role is not to tell you who to be. It is to offer a thoughtful relationship where we can understand what is happening beneath the surface, loosen what no longer serves you, and help your outer life feel more aligned with your inner one.</p>
        <p>I work especially well with young adults, college-age individuals, and people navigating trauma, OCD, anxiety, depression, recovery, identity exploration, or other seasons of profound change.</p>
        <a className="text-link text-link--rule" href="#consultation">More about me <span aria-hidden="true">↗</span></a>
      </div>
      <blockquote data-reveal>“Therapy can be both a place of refuge and a place where new ways of living begin.”</blockquote>
    </section>
  );
}

export function FeesSection() {
  return (
    <section className="sunlit-fees section-pad" id="fees">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">Fees &amp; insurance</p>
        <h2>Rates</h2>
        <p>Straightforward pricing, shared up front, so cost is never the reason you hesitate to reach out.</p>
      </div>

      <div className="fees-body">
        <dl className="rate-list" data-reveal>
          <div className="rate-row">
            <dt>
              <span className="rate-name">Complimentary Phone Consultation</span>
              <span className="rate-length">15 minutes</span>
            </dt>
            <dd>Free</dd>
          </div>
          <div className="rate-row">
            <dt>
              <span className="rate-name">Individual Therapy Session</span>
              <span className="rate-length">55 minutes</span>
            </dt>
            <dd>$225</dd>
          </div>
        </dl>

        <div className="insurance" data-reveal>
          <h3>Insurance</h3>
          <p>Aligned Within accepts coverage from these providers.</p>
          <ul className="insurance-list">
            <li className="is-accepted">
              <span className="provider">Aetna</span>
              <span className="status">Accepted</span>
            </li>
            <li className="is-accepted">
              <span className="provider">United Healthcare</span>
              <span className="status">Accepted</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="sunlit-faq section-pad" id="faq">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">Common questions</p>
        <h2>A little clarity<br />before we begin.</h2>
      </div>
      <div className="faq-list" data-reveal>
        <details><summary>How do I know if therapy is right for me?<span aria-hidden="true">+</span></summary><p>You do not need to be in crisis or have everything figured out. If something feels painful, repetitive, or out of alignment, a consultation can help you decide whether therapy feels useful now.</p></details>
        <details><summary>Do you offer in-person and online sessions?<span aria-hidden="true">+</span></summary><p>Yes. Ellie offers in-person therapy in San Diego and secure telehealth appointments for clients located throughout California.</p></details>
        <details><summary>Do you accept insurance?<span aria-hidden="true">+</span></summary><p>Yes. Aligned Within accepts Aetna and United Healthcare. If your plan is not one of these, a superbill may be available for possible out-of-network reimbursement. Coverage varies, so checking directly with your plan is recommended.</p></details>
      </div>
    </section>
  );
}
