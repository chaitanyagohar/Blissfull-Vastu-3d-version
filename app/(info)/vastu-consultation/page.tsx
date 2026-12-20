import type { Metadata } from 'next';
import Consultation from '@/components/pages/Consultation';
import { site, services } from '@/data/site';
import { pageMeta } from '@/lib/seo';

const service = services.find((s) => s.id === 'vastu')!;
const path = '/vastu-consultation';
export const metadata: Metadata = pageMeta({ path, title: `Vastu Consultation in Delhi NCR · ${site.name}`, description: 'Vastu consultations with Anshikaa Purii for homes and workplaces across Delhi NCR: online, in person or as a site visit, in Hindi or English.' });
const COVERS = [
  ['Directions', 'How the plan sits on the eight directions, and which rooms face where.'],
  ['The nine zones', 'The Vastu Purusha Mandala read across your floor plan.'],
  ['The centre', 'The Brahmasthan, the centre of the space, and how it is used.'],
  ['Entrances & light', 'Where you enter, where light and air come in.'],
  ['Room placement', 'Kitchen, bedrooms, workspace and puja room within the plan.']
];

export default function VastuPage() {
  return <Consultation service={service} topics={COVERS} />;
}
