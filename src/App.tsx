import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useDevicePerformance } from './hooks/useDevicePerformance';
import { SceneWrapper } from './components/three/SceneWrapper';
import { BarbellLoader } from './components/BarbellLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { StudentsSection } from './components/StudentsSection';
import { FeesSection } from './components/FeesSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { QuoteStrip } from './components/QuoteStrip';
import { SITE_CONTENT } from './data/content';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [loaded, setLoaded] = useState(false);
  const profile = useDevicePerformance();
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    if (!loaded || profile.prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero stagger entrance
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Scroll-triggered section reveals
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Track overall scroll progress for 3D equipment rig
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    });

    return () => ctx.revert();
  }, [loaded, profile.prefersReducedMotion]);

  return (
    <div className="relative min-h-screen bg-[#060608] text-zinc-100">
      {!loaded && (
        <BarbellLoader
          onComplete={() => setLoaded(true)}
          reducedMotion={profile.prefersReducedMotion}
        />
      )}

      {/* Lazy-loaded 3D Equipment & Particle Scene (with static fallback) */}
      <SceneWrapper profile={profile} scrollProgressRef={scrollProgressRef} />

      <Navbar />

      <main className="relative z-10">
        <HeroSection reducedMotion={profile.prefersReducedMotion} />
        <QuoteStrip quote={SITE_CONTENT.quotes[0]} />
        <AboutSection />
        <QuoteStrip quote={SITE_CONTENT.quotes[1]} />
        <AchievementsSection reducedMotion={profile.prefersReducedMotion} />
        <StudentsSection reducedMotion={profile.prefersReducedMotion} />
        <QuoteStrip quote={SITE_CONTENT.quotes[2]} />
        <FeesSection />
        <ServicesSection />
        <QuoteStrip quote={SITE_CONTENT.quotes[3]} />
        <GallerySection />
      </main>

      <ContactSection />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
