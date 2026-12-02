import type { Metadata } from 'next';

import { PageShell } from '../_components/site-chrome';

export const metadata: Metadata = {
  title: 'Fees & Insurance',
  description:
    'Session fees for Aligned Within in San Diego: a complimentary 15-minute phone consultation and $250 individual therapy sessions. Aetna and United Healthcare accepted; Blue Shield of California and Blue Promise (Medi-Cal) coming soon.',
  alternates: { canonical: '/fees' },
};

export default function FeesPage() {
  return (
    <PageShell current="/fees">
      <section className="sunlit-fees section-pad">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Rates and coverage</p>
          <h1>Fees &amp; Insurance</h1>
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
              <dd>$250</dd>
            </div>
          </dl>

          <div className="insurance" data-reveal>
            <h2>Insurance</h2>
            <p>Aligned Within accepts coverage from these providers, with more coming soon.</p>
            <ul className="insurance-list">
              <li className="is-accepted">
                <span className="provider">Aetna</span>
                <span className="status">Accepted</span>
              </li>
              <li className="is-accepted">
                <span className="provider">United Healthcare</span>
                <span className="status">Accepted</span>
              </li>
              <li>
                <span className="provider">Blue Shield of California</span>
                <span className="status">Coming soon</span>
              </li>
              <li>
                <span className="provider">Blue Promise (Medi-Cal)</span>
                <span className="status">Coming soon</span>
              </li>
            </ul>
            <h3 className="mt-10 mb-2 font-display text-[19px] font-normal">Out-of-network coverage</h3>
            <p className="m-0 max-w-[60ch] text-[16px] text-ink-soft">
              A superbill is a detailed receipt of your sessions, with the codes insurance companies need, that you can submit to your plan for out-of-network benefits. A superbill can be provided upon request so you may seek reimbursement. Reimbursement is not guaranteed and depends on your specific plan.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
