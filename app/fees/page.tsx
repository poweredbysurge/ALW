import type { Metadata } from 'next';

import { PageShell } from '../_components/site-chrome';

export const metadata: Metadata = {
  title: 'Fees & Insurance',
  description:
    'Session fees for Aligned Within in San Diego: a complimentary 15-minute phone consultation and $225 individual therapy sessions. Aetna and United Healthcare accepted.',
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
              <dd>$225</dd>
            </div>
          </dl>

          <div className="insurance" data-reveal>
            <h2>Insurance</h2>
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
    </PageShell>
  );
}
