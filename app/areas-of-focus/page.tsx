import type { Metadata } from 'next';

import { PageShell } from '../_components/site-chrome';

export const metadata: Metadata = {
  title: 'Areas of Focus',
  description:
    'Psychotherapy in San Diego with an anxiety therapist and OCD therapist: anxiety and depression, complex trauma and childhood trauma, OCD and ROCD treatment, identity, relationships and attachment, self-esteem and imposter syndrome, life changes, ADHD and neurodivergence, and substance use and recovery.',
  alternates: { canonical: '/areas-of-focus' },
};

/**
 * One row per area. Rows alternate sides: the title sits centred in one half
 * and its paragraph in the other, and the bands alternate paper and sand, so
 * the page reads as a gentle zigzag rather than a list.
 */
const areas = [
  {
    title: 'Anxiety & Depression',
    body: 'Anxiety can show up as constant worry, a racing mind, a sense of overwhelm, or a body that never quite settles, while depression can feel like heaviness, numbness, or losing interest in what once mattered. The two often travel together and can make everyday life feel harder than it should. In therapy, we work to understand what is underneath these feelings, not only to manage the symptoms. As an anxiety therapist, I help you build ways of coping, and more self-compassion, so you can feel more present, steady, and connected to yourself.',
  },
  {
    title: 'Complex Trauma & PTSD',
    body: 'Trauma can come from a single overwhelming event, or, as with complex trauma and childhood trauma, from experiences that unfolded over time in relationships where you needed safety most. Its effects can linger as hypervigilance, nightmares, emotional numbness, shame, or a sense that the past is still happening now. I offer a steady space where safety comes first and you set the pace. Drawing on evidence-based approaches to trauma treatment, we work to help your mind and body feel less on guard and more at home in the present.',
  },
  {
    title: 'OCD & Intrusive Thought Patterns',
    body: 'OCD can trap you in a cycle of intrusive thoughts, images, or urges and the compulsions, rituals, or reassurance used to quiet them. These thoughts often target what you care about most, including your relationships, as in relationship OCD (ROCD), which can make them especially distressing and hard to talk about. As an OCD therapist with specialized training in Exposure and Response Prevention (ERP), a leading evidence-based OCD treatment, I also offer ROCD treatment. Together, we practice relating differently to uncertainty so the cycle loosens and your life has more room again.',
  },
  {
    title: 'Identity Development & Exploration',
    body: 'Questions about who you are can surface at any point in life, whether around gender, sexuality, relationships, culture, values, or purpose. Sometimes the expectations of family or community make it hard to know what truly feels like you. Therapy offers a curious, affirming space to explore these questions without pressure to arrive at a fixed answer. My practice is LGBTQIA+ affirming, kink-affirming, and sex positive, and I especially value working with immigrants and anyone searching for authenticity and belonging.',
  },
  {
    title: 'Relationship Challenges, Endings & Disconnection',
    body: 'Our relationships shape how we see ourselves, and painful patterns with partners, family, or friends can be hard to step out of on your own. Drawing on attachment theory, I look at how early attachment shapes the way we love, trust, and connect. Breakups, estrangement, and slowly growing apart can bring grief, loneliness, or self-doubt. As a relationship therapist, I help you explore the patterns you bring into connection and where they began. The goal is relationships, including the one with yourself, that feel more honest, secure, and mutual.',
  },
  {
    title: 'Major Life Transitions & Adjustment',
    body: 'Even welcome life changes, like starting college or graduate school, a new career, a move, or being a parent, can unsettle your sense of who you are. Losses and unexpected changes can leave you feeling lost or uncertain about what comes next. Therapy gives you space to grieve what is ending, make sense of what is beginning, and find your footing. Together, we help you move through change in a way that reflects your own values.',
  },
  {
    title: 'Self-Esteem, Confidence & Imposter Syndrome',
    body: 'Many capable people quietly wonder if they are good enough, whether at work, in leadership, or in their closest relationships. Imposter syndrome, harsh self-criticism, and a fragile sense of self-worth can keep you from recognizing your own value. Therapy helps you understand where these beliefs began and replace them with something kinder and truer. Together, we build confidence, self-compassion, and a sense of empowerment so you can grow into your fullest potential.',
  },
  {
    title: 'ADHD & Neurodiversity',
    body: 'ADHD, neurodivergence, and other differences in how we think can mean a brain that works differently, not a brain that is broken. You might struggle with focus, time, or follow-through, feel easily overwhelmed, or carry years of being told you were not trying hard enough. Therapy offers a neurodiversity-affirming space to understand how your mind works, rebuild self-esteem, and let go of some of that shame. Together, we build practical strategies that fit the way you think, so daily life feels more manageable and more like your own.',
  },
  {
    title: 'Substance Use & Recovery',
    body: 'Alcohol and other substances often begin as a way to cope with stress, pain, or difficult feelings, and over time can start to cost more than they give. Whether you are questioning your relationship with substances, early in recovery, or working to maintain it, therapy can be a nonjudgmental place, free of shame, to explore what is underneath. We work on understanding your patterns and building self-compassion and other ways to care for yourself. Therapy can also complement other supports in your recovery, such as groups or medical care.',
  },
];

export default function AreasOfFocusPage() {
  return (
    <PageShell current="/areas-of-focus">
      <section className="section-pad bg-paper pt-20 pb-20 text-center md:pt-28 md:pb-24">
        <div className="mx-auto max-w-[760px]" data-reveal>
          <p className="eyebrow">Areas of focus</p>
          <h1 className="mt-5 mb-7 font-display text-[clamp(46px,5vw,72px)] leading-[1.02] font-light tracking-[-.04em]">
            What I help with
          </h1>
          <p className="mx-auto mb-0 max-w-[600px] text-[18px] text-clay">
            You do not need a perfect explanation for what you are feeling. These are some of the experiences I most often help people move through.
          </p>
        </div>
      </section>

      {areas.map(({ title, body }, i) => {
        const titleRight = i % 2 === 0;
        return (
          <section
            key={title}
            className={`section-pad border-t border-line py-20 md:py-28 ${i % 2 === 0 ? 'bg-sand' : 'bg-paper'}`}
          >
            <div className="mx-auto grid max-w-[1180px] items-center gap-8 md:grid-cols-2 md:gap-[6vw]" data-reveal>
              <div className={`flex flex-col items-center text-center ${titleRight ? 'md:order-2' : ''}`}>
                <h2 className="m-0 max-w-[14ch] font-display text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-light tracking-[-.025em] text-balance">
                  {title}
                </h2>
                <span className="mt-6 block h-px w-14 bg-gold" aria-hidden="true" />
              </div>
              <p className={`m-0 text-[18px] text-ink-soft ${titleRight ? 'md:order-1' : ''}`}>{body}</p>
            </div>
          </section>
        );
      })}
    </PageShell>
  );
}
