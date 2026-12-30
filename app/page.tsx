import { SiteHeader } from '@/components/SiteHeader';
import { HeaderOffset } from '@/components/HeaderOffset';
import { Intro, Projects, MoreWork, About } from '@/components/Home';
import { OceanDivider } from '@/components/OceanDivider';
import { DataSection } from '@/components/DataSection';
import { FootageBand } from '@/components/FootageBand';
import { Toolkit } from '@/components/Toolkit';
import { ResumeSection } from '@/components/ResumeSection';
import { ClosingLantern } from '@/components/ClosingLantern';
import { SiteFooter } from '@/components/SiteFooter';
import { RevealOnScroll } from '@/components/RevealOnScroll';

export default function Page() {
  return (
    <div className="relative min-h-screen bg-[#040c16]">
      <HeaderOffset />
      <SiteHeader />
      <RevealOnScroll />
      {/*
        Intentional 7-act dive order:
          I.   Surface      — Intro over live reef film (#040c16)
          II.  Proof        — Projects + MoreWork unified (#040c16)
               Bridge       — Soft luminous ribbon divider (#040c16 -> #030a12)
          III. The Current  — Data & Analytics over Bloom fluid wave (#030a12)
          IV.  The Descent  — Mooring-rope film interlude (#030a12)
          V.   The Builder  — About & Experience beside reef octopus (#030a12)
          VI.  Capabilities — Skills & Credentials beside jellyfish (#020810)
          VII. The Dossier  — Warm-paper Résumé sheet (#02070e)
         VIII. The Lantern  — Octopus holding cyan lantern Contact & Footer (#02060b)
      */}
      <main id="top" className="relative z-10">
        <Intro />
        <div data-reveal>
          <Projects />
        </div>
        <div data-reveal>
          <MoreWork />
        </div>
        <OceanDivider />
        <div data-reveal>
          <DataSection />
        </div>
        <div data-reveal>
          <FootageBand />
        </div>
        <div data-reveal>
          <About />
        </div>
        <div data-reveal>
          <Toolkit />
        </div>
        <div data-reveal>
          <ResumeSection />
        </div>
        <ClosingLantern />
        <SiteFooter footage />
      </main>
    </div>
  );
}
