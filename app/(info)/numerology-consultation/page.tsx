import type { Metadata } from 'next';
import { site } from '@/data/site';
import { pageMeta } from '@/lib/seo';
import ServicePage from '@/components/practice/ServicePage';
import Reading from '@/components/practice/Reading';

const path = '/numerology-consultation';
export const metadata: Metadata = pageMeta({
  path,
  title: `Numerology Consultation in Delhi NCR & Online · ${site.name}`,
  description:
    'Numerology consultations with Anshikaa Purii: your date of birth and name read together. Online or in person across Delhi NCR, in Hindi or English.',
});
const COVERS = [
  ['Root number', 'Mulank: from the day you were born.'],
  ['Destiny number', 'Bhagyank: from your full date of birth.'],
  ['Name number', 'The numbers carried by your name.'],
  ['Lo Shu grid', 'Which numbers appear in your date of birth, and which are missing.'],
];

export default function Page() {
  return (
    <ServicePage id="numerology" topics={COVERS}>
      <Reading />
    </ServicePage>
  );
}
