import type { Metadata } from 'next';
import Link from 'next/link';

import { PageShell } from '../_components/site-chrome';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Common questions about starting psychotherapy with Ellie Wheeler, Psy.D. in San Diego: fit, in-person and telehealth sessions, OCD and ROCD treatment, LGBTQIA+ and kink-affirming care, and insurance.',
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
          <details><summary>Do you offer OCD treatment, including ROCD?<span aria-hidden="true">+</span></summary><p>Yes. As an OCD therapist with specialized training in Exposure and Response Prevention (ERP), Ellie offers OCD treatment for intrusive thoughts and compulsions of all kinds, including relationship OCD (ROCD) treatment. Read more under <Link className="faq-link" href="/areas-of-focus">Areas of Focus</Link>.</p></details>
          <details><summary>Is your practice LGBTQIA+, kink, and sex positive affirming?<span aria-hidden="true">+</span></summary><p>Yes. Aligned Within is an affirming space for LGBTQIA+ individuals, people in kink communities, and anyone exploring gender, sexuality, or relationships. Ellie approaches every part of who you are with respect, curiosity, and without judgment.</p></details>
          <details><summary>Do you accept insurance?<span aria-hidden="true">+</span></summary><p>Yes. Aligned Within accepts Aetna and United Healthcare, with Blue Shield of California and Blue Promise (Medi-Cal) coming soon; see <Link className="faq-link" href="/fees">Fees &amp; Insurance</Link> for details. If your plan is not one of these, a superbill may be available for possible out-of-network reimbursement. Coverage varies, so checking directly with your plan is recommended.</p></details>
          <details><summary>What is a superbill?<span aria-hidden="true">+</span></summary><p>A superbill is a detailed receipt of your sessions, with the dates, fees, and codes insurance companies need, that you can submit to your plan for out-of-network benefits. A superbill can be provided upon request so you may seek reimbursement. Reimbursement is not guaranteed and depends on your specific plan, so checking with your insurer first is recommended.</p></details>
        </div>
      </section>
    </PageShell>
  );
}
