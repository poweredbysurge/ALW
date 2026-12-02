import type { Metadata } from 'next';
import Link from 'next/link';

import { LegalShell } from '../_components/legal-shell';
import { SmsConsent } from '../_components/sms-consent';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Aligned Within Psychological Services PC collects, uses and protects information submitted through this website, including text messaging opt-in data.',
  alternates: { canonical: '/privacy' },
};

const UPDATED = 'December 1, 2026';

export default function PrivacyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      updated={UPDATED}
      intro="This policy explains what Aligned Within Psychological Services PC collects through this website, how it is used, and the choices available to you. It covers the website only. Information you share inside therapy is governed separately by the Notice of Privacy Practices described below."
    >
      <section>
        <h2>Who we are</h2>
        <p>
          Aligned Within Psychological Services PC is a clinical psychology practice owned by
          Ellie Wheeler, Psy.D., located at 4305 Gesner St, San Diego, CA 92117. You can reach
          us at <a href="tel:+16193049955">(619) 304-9955</a> or{' '}
          <a href="mailto:ellie@alignedwithinpsych.com">ellie@alignedwithinpsych.com</a>.
        </p>
      </section>

      <section>
        <h2>What this website collects</h2>
        <p>
          This website does not ask you for information directly, and we do not run advertising
          trackers or sell data about visitors. To request a consultation, the website links to a
          contact form hosted by SimplePractice, the secure, HIPAA-compliant platform the practice
          uses for client records and scheduling. What you enter there, such as your name, contact
          details and a message, goes directly to the practice&rsquo;s SimplePractice account.
        </p>
        <p>
          Please share only what feels comfortable in that message. If you would rather not write
          anything personal, a name and a way to reach you is enough.
        </p>
      </section>

      <section>
        <h2>Text messaging and SMS</h2>
        <SmsConsent className="sms-consent--legal" />
        <p className="legal-callout">
          Aligned Within Psychological Services PC does not share mobile numbers, text messaging
          originator opt-in data, or consent with any third parties or affiliates for marketing or
          promotional purposes.
        </p>
        <p className="legal-callout">
          Text messaging originator opt-in data and consent will not be shared with any third
          parties, excluding aggregators and providers of the Text Message services.
        </p>
        <p>
          If you give us your mobile number and agree to receive text messages, we use it only to
          reach you about your own appointments and enquiries. Message frequency varies. Message
          and data rates may apply. Reply STOP at any time to stop messages, or HELP for help. The
          full programme description is in our <Link href="/terms">Terms of Service</Link>.
        </p>
      </section>

      <section>
        <h2>How information is used</h2>
        <ul>
          <li>To reply to your enquiry and arrange a consultation.</li>
          <li>To communicate with you about scheduling, by email, phone or text as you prefer.</li>
          <li>To meet legal, professional and record keeping obligations that apply to a licensed practice.</li>
        </ul>
        <p>
          We do not sell your information. We do not share it for anyone else&rsquo;s marketing.
        </p>
      </section>

      <section>
        <h2>Service providers</h2>
        <p>
          Running a website means a small number of companies necessarily handle data on our
          behalf. They are permitted to use it only to provide their service to us:
        </p>
        <ul>
          <li><b>Vercel</b> hosts the website and processes the usual server request logs.</li>
          <li><b>SimplePractice</b> hosts the contact form and receives consultation requests, under a Business Associate Agreement with the practice.</li>
          <li><b>Psychology Today</b> serves the verification badge in the footer.</li>
        </ul>
      </section>

      <section>
        <h2>Health information and HIPAA</h2>
        <p>
          Protected health information created in the course of care is governed by the Health
          Insurance Portability and Accountability Act and by California law, and is described in
          the practice&rsquo;s Notice of Privacy Practices. That notice is a separate document,
          provided to you at the start of care, and it is the authoritative statement of your
          rights over your clinical record. This website policy does not replace it.
        </p>
        <p>
          Consultation requests sent through the SimplePractice contact form are received in the
          practice&rsquo;s secure SimplePractice account and treated with the same care. Ordinary
          email and text messages are not secure clinical channels, so please keep them to
          scheduling.
        </p>
      </section>

      <section>
        <h2>If you are in California</h2>
        <p>
          California residents may ask what personal information we hold about them, ask for it to
          be deleted, and ask us to correct it. We will not treat you differently for asking.
          Medical information held as part of a clinical record is handled under the health
          privacy laws described above rather than these general rights. To make a request, write
          to <a href="mailto:ellie@alignedwithinpsych.com">ellie@alignedwithinpsych.com</a>.
        </p>
      </section>

      <section>
        <h2>Keeping information safe</h2>
        <p>
          The site is served over an encrypted connection, consultation requests are received in
          the practice&rsquo;s secure SimplePractice account, and access is limited to Dr Wheeler and anyone she authorises
          to support the practice. No method of transmission over the internet is perfectly
          secure, and we cannot guarantee absolute security.
        </p>
      </section>

      <section>
        <h2>Children</h2>
        <p>
          This website is intended for adults. We do not knowingly collect information from
          children under 13 through this site. Enquiries about care for a minor should come from a
          parent or legal guardian.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          If this policy changes, the revised version will be posted here with a new date at the
          top. Material changes affecting how we use the information you have already given us
          will be communicated directly where we are able to reach you.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about this policy can go to{' '}
          <a href="mailto:ellie@alignedwithinpsych.com">ellie@alignedwithinpsych.com</a>, by phone
          on <a href="tel:+16193049955">(619) 304-9955</a>, or by post to 4305 Gesner St, San
          Diego, CA 92117.
        </p>
      </section>
    </LegalShell>
  );
}
