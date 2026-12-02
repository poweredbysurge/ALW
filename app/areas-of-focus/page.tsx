import type { Metadata } from 'next';

import { PageShell } from '../_components/site-chrome';

export const metadata: Metadata = {
  title: 'Areas of Focus',
  description:
    'Therapy in San Diego for anxiety and depression, complex trauma and PTSD, OCD, identity, relationships, life transitions, ADHD and neurodiversity, and substance use and recovery.',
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
    body: 'Anxiety can show up as constant worry, a racing mind, or a body that never quite settles, while depression can feel like heaviness, numbness, or losing interest in what once mattered. The two often travel together and can make everyday life feel harder than it should. In therapy, we work to understand what is underneath these feelings, not only to manage the symptoms. Together, we build ways of coping that help you feel more present, steady, and connected to yourself.',
  },
  {
    title: 'Complex Trauma & PTSD',
    body: 'Trauma can come from a single overwhelming event or from experiences that unfolded over time, often in relationships where you needed safety most. Its effects can linger as hypervigilance, nightmares, emotional numbness, or a sense that the past is still happening now. I offer a steady space where safety comes first and you set the pace. Drawing on evidence-based approaches to trauma treatment, we work to help your mind and body feel less on guard and more at home in the present.',
  },
  {
    title: 'OCD & Intrusive Thought Patterns',
    body: 'OCD can trap you in a cycle of unwanted thoughts, images, or urges and the rituals or reassurance used to quiet them. These thoughts often target what you care about most, which can make them especially distressing and hard to talk about. I have specialized training in Exposure and Response Prevention (ERP), a leading evidence-based treatment for OCD. Together, we practice relating differently to uncertainty so the cycle loosens and your life has more room again.',
  },
  {
    title: 'Identity Development & Exploration',
    body: 'Questions about who you are can surface at any point in life, whether around gender, sexuality, culture, values, or purpose. Sometimes the expectations of family or community make it hard to know what truly feels like you. Therapy offers a curious, affirming space to explore these questions without pressure to arrive at a fixed answer. I especially value working with LGBTQIA+ individuals, immigrants, and anyone navigating more than one world at once.',
  },
  {
    title: 'Relationship Challenges, Endings & Disconnection',
    body: 'Our relationships shape how we see ourselves, and painful patterns with partners, family, or friends can be hard to step out of on your own. Breakups, estrangement, and slowly growing apart can bring grief, loneliness, or self-doubt. In therapy, we explore the patterns you bring into connection and where they began. The goal is relationships, including the one with yourself, that feel more honest, secure, and mutual.',
  },
  {
    title: 'Major Life Transitions & Adjustment',
    body: 'Even welcome changes, like starting college or graduate school, a new career, a move, or becoming a parent, can unsettle your sense of who you are. Losses and unexpected changes can leave you feeling unmoored. Therapy gives you space to grieve what is ending, make sense of what is beginning, and find your footing. Together, we help you move through change in a way that reflects your own values.',
  },
  {
    title: 'ADHD & Neurodiversity',
    body: 'ADHD and other forms of neurodivergence can mean a brain that works differently, not a brain that is broken. You might struggle with focus, time, or follow-through, feel easily overwhelmed, or carry years of being told you were not trying hard enough. Therapy offers a neurodiversity-affirming space to understand how your mind works and to let go of some of that shame. Together, we build practical strategies that fit the way you think, so daily life feels more manageable and more like your own.',
  },
  {
    title: 'Substance Use & Recovery',
    body: 'Alcohol and other substances often begin as a way to cope with stress, pain, or difficult feelings, and over time can start to cost more than they give. Whether you are questioning your relationship with substances, early in recovery, or working to maintain it, therapy can be a nonjudgmental place to explore what is underneath. We work on understanding your patterns and building other ways to care for yourself. Therapy can also complement other supports in your recovery, such as groups or medical care.',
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
