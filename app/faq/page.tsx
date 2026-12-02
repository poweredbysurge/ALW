import type { Metadata } from 'next';
import Link from 'next/link';

import { PageShell } from '../_components/site-chrome';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Common questions about starting therapy with Ellie Wheeler, Psy.D. in San Diego: fit, in-person and telehealth sessions, and insurance.',
  alternates: { canonical: '/faq' },
};

export default function FaqPage() {
  return (
    <PageShell current="/faq">
      <section className="sunlit-faq section-pad">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">FAQ</p>
          <h1>A little clarity<br />before we begin.</h1>
        </div>
        <div className="faq-list" data-reveal>
          <details><summary>How do I know if therapy is right for me?<span aria-hidden="true">+</span></summary><p>You do not need to be in crisis or have everything figured out. If something feels painful, repetitive, or out of alignment, a consultation can help you decide whether therapy feels useful now.</p></details>
          <details><summary>Do you offer in-person and online sessions?<span aria-hidden="true">+</span></summary><p>Yes. Ellie offers in-person therapy in San Diego and secure telehealth appointments for clients located throughout California.</p></details>
          <details><summary>Do you accept insurance?<span aria-hidden="true">+</span></summary><p>Yes. Aligned Within accepts Aetna and United Healthcare; see <Link className="faq-link" href="/fees">Fees &amp; Insurance</Link> for details. If your plan is not one of these, a superbill may be available for possible out-of-network reimbursement. Coverage varies, so checking directly with your plan is recommended.</p></details>
        </div>
      </section>
    </PageShell>
  );
}
