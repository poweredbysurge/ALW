import type { Metadata } from 'next';
import { Home } from './_components/home';

export const metadata: Metadata = {
  description:
    'Ellie Wheeler, Psy.D. is a San Diego psychologist, anxiety therapist, and OCD therapist. Psychotherapy for anxiety, OCD and ROCD treatment, complex trauma, identity, relationships, and life changes. In person in Bay Park and via telehealth across California.',
};

export default function HomePage() {
  return <Home />;
}
