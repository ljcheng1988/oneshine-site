import { BezierEasingProvider } from '@/lib/easing';
import { StudioProvider } from '@/state/studio';
import { Navbar } from '@/sections/Navbar';
import { Hero } from '@/sections/Hero';
import { Studio } from '@/sections/Studio';
import { Pricing } from '@/sections/Pricing';
import { Crafts } from '@/sections/Crafts';
import { SampleBox } from '@/sections/SampleBox';
import { Rfq } from '@/sections/Rfq';
import { Footer } from '@/sections/Footer';
import { EasingLab } from '@/components/EasingLab';

export default function App() {
  return (
    <BezierEasingProvider>
      <StudioProvider>
        <div className="paper-grain relative min-h-screen bg-parchment text-ink">
          <Navbar />
          <main>
            <Hero />
            <Studio />
            <Pricing />
            <Crafts />
            <SampleBox />
            <Rfq />
          </main>
          <Footer />
          <EasingLab />
        </div>
      </StudioProvider>
    </BezierEasingProvider>
  );
}
