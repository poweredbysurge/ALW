import type { Metadata } from 'next';
import Image from 'next/image';

import { PageShell } from '../_components/site-chrome';

export const metadata: Metadata = {
  title: 'About Dr. Wheeler',
  description:
    'Ellie Wheeler, Psy.D. is a licensed clinical psychologist and OCD therapist in San Diego, California, offering psychotherapy grounded in psychodynamic therapy, ACT, attachment theory, and ERP for OCD.',
  alternates: { canonical: '/about' },
};

const heading = 'mt-16 mb-5 font-display text-[clamp(28px,2.6vw,36px)] leading-[1.15] font-normal tracking-[-.015em]';
const body = 'mb-5 max-w-[640px] text-[17px] text-clay-mid';

export default function AboutPage() {
  return (
    <PageShell current="/about">
      <section className="section-pad grid gap-14 bg-paper pt-20 pb-28 md:grid-cols-[.8fr_1.2fr] md:gap-[7vw] md:pt-32 md:pb-36">
        <figure className="m-0 md:sticky md:top-36 md:self-start" data-reveal>
          <Image
            className="block h-auto max-h-[720px] w-full object-cover object-[50%_20%]"
            src="/ellie/ellie-about-1200.jpg"
            alt="Ellie Wheeler, Psy.D., seated in her San Diego therapy office"
            width={1200}
            height={1804}
            sizes="(max-width: 768px) 100vw, 36vw"
            priority
          />
          <figcaption className="pt-3 text-[11px] tracking-[.08em] text-clay uppercase">
            Clinical Psychologist · San Diego, CA
          </figcaption>
        </figure>

        <div data-reveal>
          <p className="eyebrow">About</p>
          <h1 className="mt-5 mb-8 font-display text-[clamp(46px,5vw,72px)] leading-[1.02] font-light tracking-[-.04em]">
            About Dr. Wheeler
          </h1>
          <p className="mb-5 max-w-[640px] font-display text-[22px] leading-[1.5] font-light text-ink">
            Dr. Wheeler is a licensed clinical psychologist based in San Diego, California. She earned her doctorate in Clinical Psychology from Alliant International University (California School of Professional Psychology), with an emphasis in Integrative Psychology. Her clinical experience includes working with culturally diverse college students and adults across a range of settings, including university counseling centers and private practice.
          </p>

          <h2 className={heading}>My Clinical Interests</h2>
          <p className={body}>
            I enjoy working with individuals who are interested in understanding themselves more deeply, exploring patterns that may be keeping them stuck, and developing a greater sense of connection with themselves and others.
          </p>
          <p className={body}>
            I have a particular interest in identity development, personal growth, and the ways our experiences and relationships shape who we become. I also value working with culturally diverse individuals, including LGBTQIA+ individuals, immigrants, and healthcare professionals, and recognize the importance of understanding each person’s unique cultural, relational, and lived experiences.
          </p>
          <p className={body}>
            I also enjoy supporting healthcare professionals and others in leadership roles who are navigating imposter syndrome, self-doubt, and the pressure to hold it all together.
          </p>

          <h2 className={heading}>My Training &amp; Background</h2>
          <p className={body}>
            My clinical training has included a range of therapeutic approaches, including psychodynamic therapy, Acceptance and Commitment Therapy (ACT), and Exposure and Response Prevention (ERP). I have completed specialized training in ERP for OCD and related disorders, as well as training in evidence-based approaches to trauma treatment.
          </p>
          <p className={body}>
            My integrative training allows me to draw from different therapeutic perspectives and interventions, tailoring treatment to each person’s individual experiences, needs, and goals.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
