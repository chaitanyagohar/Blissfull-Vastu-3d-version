import type { Metadata } from 'next';
import Story from '@/components/providers/Story';
import WorldLoader from '@/components/three/WorldLoader';
import Nav from '@/components/ui/Nav';
import Arrival from '@/components/ui/Arrival';
import Hud from '@/components/ui/Hud';
import JsonLd from '@/components/seo/JsonLd';
import Hero from '@/components/sections/Hero';
import Philosophy from '@/components/sections/Philosophy';
import Vastu from '@/components/sections/Vastu';
import Numerology from '@/components/sections/Numerology';
import NavagrahaSection from '@/components/sections/Navagraha';
import Light from '@/components/sections/Light';
import Services from '@/components/sections/Services';
import About from '@/components/sections/About';
import Approach from '@/components/sections/Approach';
import Testimonials from '@/components/sections/Testimonials';
import Final from '@/components/sections/Final';
import Footer from '@/components/sections/Footer';
import { pageMeta } from '@/lib/seo';
import Iris from '@/components/three/Iris';

export const metadata: Metadata = pageMeta({ path: '/' });

export default function Home() {
  return (
    <Story>
      <Arrival />
      <JsonLd path="/" />
      <WorldLoader />
      <Iris />
      <Nav />
      <Hud />
      <main id="main">
        <Hero />
        <div className="consultation-intro"><Services /></div>
        <Philosophy />
        <Vastu />
        <Numerology />
        <NavagrahaSection />
        <Light />
        <div id="studio" data-chapter="6" className="studio">
          <div className="profile-band"><About /></div>
          <Approach />
          <Testimonials />
        </div>
        <Final />
      </main>
      <Footer />
    </Story>
  );
}
