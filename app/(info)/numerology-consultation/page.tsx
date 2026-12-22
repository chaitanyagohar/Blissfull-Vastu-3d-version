import type { Metadata } from 'next';
import Consultation from '@/components/pages/Consultation';
import { site, services } from '@/data/site';
import { pageMeta } from '@/lib/seo';

const service = services.find((s) => s.id === 'numerology')!;
const path = '/numerology-consultation';
export const metadata: Metadata = pageMeta({ path, title: `Numerology Consultation in Delhi NCR & Online · ${site.name}`, description: 'Numerology consultations with Anshikaa Purii: your date of birth and name read together. Online or in person across Delhi NCR, in Hindi or English.' });
const COVERS = [
  ['Root number', 'Your Mulank comes from the day of the month you were born.'],
  ['Destiny number', 'Your Bhagyank uses the digits in your full date of birth.'],
  ['Name number', 'How the letters in your name translate into numbers.'],
  ['Lo Shu grid', 'Which numbers appear in your date of birth, and which are missing.']
];

export default function NumerologyPage() {
  return <Consultation service={service} topics={COVERS} />;
}
