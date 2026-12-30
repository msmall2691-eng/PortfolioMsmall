import { SiteHeader } from '@/components/SiteHeader';
import { HeaderOffset } from '@/components/HeaderOffset';
import { AmbientOceanCanvas } from '@/components/AmbientOceanCanvas';
import { Intro, Projects, MoreWork, About } from '@/components/Home';
import { Toolkit } from '@/components/Toolkit';
import { DataSection } from '@/components/DataSection';
import { FootageBand } from '@/components/FootageBand';
import { ResumeSection } from '@/components/ResumeSection';
import { SiteFooter } from '@/components/SiteFooter';
import { RevealOnScroll } from '@/components/RevealOnScroll';

export default function Page() {
  return (
    <div className="relative min-h-screen">
      <AmbientOceanCanvas />
      <HeaderOffset />
      <SiteHeader />
      <RevealOnScroll />
      <main id="top" className="relative z-10">
        <Intro />
        <div data-reveal>
          <Projects />
        </div>
        <div data-reveal>
          <DataSection />
        </div>
        <div data-reveal>
          <FootageBand />
        </div>
        <div data-reveal>
          <MoreWork />
        </div>
        <div data-reveal>
          <Toolkit />
        </div>
        <div data-reveal>
          <About />
        </div>
        <div data-reveal>
          <ResumeSection />
        </div>
        {/* Two clips render on this page, so the credit belongs here. */}
        <SiteFooter footage />
      </main>
    </div>
  );
}
