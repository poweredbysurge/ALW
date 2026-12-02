import type { Metadata } from 'next';

import { PageShell } from '../_components/site-chrome';

export const metadata: Metadata = {
  title: 'My Approach',
  description:
    'An integrative, evidence-based approach to psychotherapy in San Diego, drawing on psychodynamic therapy, attachment theory, Acceptance and Commitment Therapy, and ERP for OCD treatment.',
  alternates: { canonical: '/my-approach' },
};

const body = 'mb-6 text-[18px] text-ink-soft';

export default function ApproachPage() {
  return (
    <PageShell current="/my-approach">
      <section className="sunlit-modalities section-pad">
        <div className="mb-20 grid gap-10 md:grid-cols-[.9fr_1.1fr] md:gap-[6vw]">
          <div className="modalities-intro mb-0! w-auto!" data-reveal>
            <p className="eyebrow">My approach</p>
            <h1>Depth and direction,<br />held together.</h1>
          </div>
          <div className="md:pt-12" data-reveal>
            <p className="mb-8 font-display text-[24px] leading-[1.45] font-light text-ink italic">
              My role is not to tell you who to be. It is to offer a thoughtful, collaborative, and client-centered relationship where we can build insight into what is happening beneath the surface, loosen what no longer serves you, and help your outer life feel more aligned with your inner one.
            </p>
            <p className={body}>
              Together, we can turn that insight into meaningful action and create changes that feel authentic to who you are and how you want to live.
            </p>
            <p className={body}>
              My approach is integrative and grounded in evidence-based therapy. I draw primarily from psychodynamic therapy and Acceptance and Commitment Therapy (ACT), while incorporating relational, attachment-based, mindfulness-based, and mind-body approaches. I believe our experiences are shaped not only by our thoughts and emotions, but also by our relationships, histories, and the ways we experience the world through our bodies.
            </p>
            <p className={body}>
              I value creating a therapeutic space that feels warm, authentic, and accepting, where you can explore difficult experiences, develop a deeper understanding of yourself, and move toward meaningful change at a pace that feels right for you.
            </p>
            <p className={body}>
              Wherever you are on your journey, my hope is that therapy leaves you with more self-compassion, confidence, and a genuine sense of empowerment in your own life.
            </p>
          </div>
        </div>

        <h2 className="mb-8 font-body text-xs font-semibold tracking-[.14em] text-ink uppercase">Approaches I draw from</h2>
        <div className="modality-cards">
          <article data-reveal>
            <p className="mt-0 mb-12 min-h-0 font-body text-[13px] leading-snug font-semibold tracking-[.2em] text-sage uppercase">Understand the roots</p>
            <h3>Psychodynamic Therapy</h3>
            <p>We notice how earlier relationships and experiences live in the present, bringing the unseen into view so you can respond with greater freedom. Put simply, it is a way of getting curious about why you feel and react the way you do. Many of our patterns made sense once, perhaps in childhood or during a hard season, and quietly carried on. Understanding where they come from gives you more choice about how you want to live now.</p>
          </article>
          <article data-reveal>
            <p className="mt-0 mb-12 min-h-0 font-body text-[13px] leading-snug font-semibold tracking-[.2em] text-sage uppercase">Live by your values</p>
            <h3>Acceptance & Commitment Therapy</h3>
            <p>ACT helps you make room for difficult inner experiences while choosing actions grounded in what matters most to you. Rather than fighting anxious thoughts or painful feelings, you learn to notice them without letting them run the show. Then we get clear on what you truly care about and take small, real steps in that direction. Think of it as learning to carry what is hard while still moving toward a life that feels like yours.</p>
          </article>
          <article data-reveal>
            <p className="mt-0 mb-12 min-h-0 font-body text-[13px] leading-snug font-semibold tracking-[.2em] text-sage uppercase">Expand your life</p>
            <h3>Exposure & Response Prevention</h3>
            <p>ERP is a proven approach for OCD that helps you practice meeting uncertainty without returning to compulsions. OCD convinces you that a ritual, a check, or a bit of reassurance will make the fear go away, but each time it only makes the cycle stronger. In ERP, we gradually face what triggers the fear, at a pace you agree to, while practicing not responding the old way. Over time, you learn that you can handle the discomfort, and the fear begins to lose its grip.</p>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
