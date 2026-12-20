import type { Metadata } from 'next';
import { site } from '@/data/site';
import { pageMeta } from '@/lib/seo';
import ServicePage from '@/components/practice/ServicePage';
import Plan from '@/components/practice/Plan';

const path = '/vastu-consultation';
export const metadata: Metadata = pageMeta({
  path,
  title: `Vastu Consultation in Delhi NCR · ${site.name}`,
  description:
    'Vastu consultations with Anshikaa Purii for homes and workplaces across Delhi NCR: online, in person or as a site visit, in Hindi or English.',
});
const COVERS = [
  ['Directions', 'Which direction each room faces and how it sits within the plan.'],
  ['The nine zones', 'The Vastu Purusha Mandala read across your floor plan.'],
  ['The centre', 'The Brahmasthan, the centre of the space, and how it is used.'],
  ['Entrances & light', 'Where you enter and how light and air move through your space.'],
  ['Room placement', 'Kitchen, bedrooms, workspace and puja room within the plan.'],
];

export default function Page() {
  return (
    <ServicePage id="vastu" topics={COVERS}>
      <Plan />
    </ServicePage>
  );
}
