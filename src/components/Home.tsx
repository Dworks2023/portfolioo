import React, { lazy, Suspense, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import ErrorBoundary from '../components/common/ErrorBoundary'; // Adjust path if needed


// Lazy load sections to improve initial load performance
const HeroSection = lazy(() => import('./sections/HeroSection'));
const AboutSection = lazy(() => import('./sections/AboutSection'));
const SkillsSection = lazy(() => import('./sections/SkillsSection'));
const ProjectsSection = lazy(() => import('./sections/ProjectsSection'));
const ExperienceSection = lazy(() => import('./sections/ExperienceSection'));
const CertificationsSection = lazy(() => import('./sections/CertificationsSection'));
const ContactSection = lazy(() => import('./sections/ContactSection'));
const FooterSection = lazy(() => import('./sections/FooterSection'));

const Home = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Set up smooth scrolling
  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Skip smooth scrolling setup if user prefers reduced motion
      return;
    }

    const handleScroll = (e: WheelEvent) => {
      if (!scrollRef.current) return;
      
      // Get the current scroll target
      const target = e.target as Node;
      
      // Check if the target is within a scrollable component (like the project carousel)
      // that should maintain its native scrolling behavior
      if (
        target.nodeName === 'CANVAS' || 
        target.nodeName === 'BUTTON' ||
        (target instanceof HTMLElement && target.closest('[data-scroll-native="true"]'))
      ) {
        return;
      }
    };

    window.addEventListener('wheel', handleScroll, { passive: false });
    
    return () => {
      window.removeEventListener('wheel', handleScroll);
    };
  }, []);

  return (
    <div ref={scrollRef} id="main-content" className="relative">
      {/* Loading Screen */}
      <motion.div 
        className="fixed inset-0 z-50 bg-white dark:bg-slate-900 flex items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        style={{ pointerEvents: 'none' }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
            Loading Experience...
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content */}
      <ErrorBoundary>
        <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
          <section id="hero">
            <HeroSection />
          </section>

          <section id="about">
            <AboutSection />
          </section>

          <section id="skills">
            <SkillsSection />
          </section>

          <section id="projects">
            <ProjectsSection />
          </section>

          <section id="experience">
            <ExperienceSection />
          </section>

          <section id="certifications">
            <CertificationsSection />
          </section>

          <section id="contact">
            <ContactSection />
          </section>

          <FooterSection />
        </Suspense>
      </ErrorBoundary>

    </div>
  );
};

export default Home;