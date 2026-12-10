import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { AboutSection } from './components/sections/AboutSection';
import { BeyondScreenSection } from './components/sections/BeyondScreenSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { GeopoliticsSection } from './components/sections/GeopoliticsSection';
import { HeroSection } from './components/sections/HeroSection';
import { InterestsSection } from './components/sections/InterestsSection';
import { LeadershipSection } from './components/sections/LeadershipSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/ui/Navbar';
import { Preloader } from './components/ui/Preloader';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { useCapabilities } from './hooks/useCapabilities';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const capabilities = useCapabilities();
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (capabilities.reducedMotion || capabilities.isMobile) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('main > section');
      sections.forEach((sec) => {
        if (sec.id === 'home') return;
        gsap.fromTo(
          sec,
          { opacity: 0.92 },
          {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, [capabilities.reducedMotion, capabilities.isMobile]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={mainRef} className="min-h-screen bg-[#05080D] text-[#F5F7FA]">
        <Preloader reducedMotion={capabilities.reducedMotion} />
        <ScrollProgress />
        <CustomCursor disabled={capabilities.reducedMotion || capabilities.isTouch} />
        <Navbar />

        <main>
          <HeroSection capabilities={capabilities} />
          <AboutSection />
          <InterestsSection capabilities={capabilities} />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
          <LeadershipSection />
          <GeopoliticsSection capabilities={capabilities} />
          <BeyondScreenSection />
        </main>

        <ContactSection />
      </div>
    </MotionConfig>
  );
}

export default App;
