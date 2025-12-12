// src/components/sections/ExperienceSection.tsx

import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '../../hooks/useTheme';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const experienceData = [
  {
    id: 1,
    role: "Master of Professional Studies in Analytics",
    company: "Northeastern University",
    period: "December 2026",
    description: "Pursuing a Master of Professional Studies in Analytics at Northeastern University, Boston. Curriculum emphasizes data engineering, predictive modeling, and advanced visualization techniques.",
    achievements: [
      
    ]
  },
  {
    id: 2,
    role: "Analytics and Reporting Specialist",
    company: "City on a Hill Church",
    period: "September 2024 – Present",
    description: "Designed dashboards, AI-driven reports, and optimized data models to deliver actionable insights. Integrated datasets and improved reporting performance to support strategic planning and resource use.",
    achievements: [
      
    ]
  },
  {
    id: 3,
    role: "Data Engineering & Analytics Intern",
    company: "SBL Technologies",
    period: "June 2023 – March 2024",
    description: "Built ETL pipelines in GCP, developed dashboards, and applied Python analytics to deliver insights. Created documentation frameworks and automated workflows to improve reporting and team efficiency.",
    achievements: [
      
    ]
  },
  {
    id: 4,
    role: "Data & Insights Analyst ",
    company: "Revival Christian Centre",
    period: "September 2016 – December 2019",
    description: "Engineered R and SQL models with interactive dashboards to uncover consumer behavior and real-time insights. Applied predictive analytics and automation to optimize campaigns and streamline reporting efficiency.",
    achievements: [
      
    ]
  }
];

interface TimelineNodeProps {
  experience: typeof experienceData[0];
  index: number;
}

const TimelineNode: React.FC<TimelineNodeProps> = ({ experience, index }) => {
  const { theme } = useTheme();
  const nodeRef = useRef<HTMLDivElement>(null);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={nodeRef}
      className={`relative mb-16 ${isEven ? 'md:ml-auto' : ''} md:w-[95%]`}
      initial={{ opacity: 0, y: 50, x: isEven ? 50 : -50 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div
        className={`hidden md:block absolute top-6 ${isEven ? 'left-[-75px]' : 'right-[-75px]'} w-[75px] h-[2px] bg-blue-500 dark:bg-blue-400`}
      />

      <div
        className={`absolute top-5 ${isEven ? 'left-[-92px]' : 'right-[-92px]'} w-8 h-8 rounded-full hidden md:flex items-center justify-center z-10`}
        style={{
          backgroundImage: `linear-gradient(45deg, ${theme === 'dark' ? '#4338ca' : '#3b82f6'}, ${theme === 'dark' ? '#7e22ce' : '#60a5fa'})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          boxShadow: `0 0 10px 2px ${theme === 'dark' ? 'rgba(99, 102, 241, 0.6)' : 'rgba(37, 99, 235, 0.4)'}`
        }}
      >
        <div className="w-3 h-3 rounded-full bg-white" />
      </div>

      <div
        className={`
          p-6 rounded-xl shadow-lg backdrop-blur-sm
          ${theme === 'dark'
            ? 'bg-slate-800/80 border border-slate-700'
            : 'bg-white/90 border border-slate-200'}
        `}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
          <h3 className="text-sm   font-bold text-slate-900 dark:text-white">
            {experience.role}
          </h3>
          <div className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-1 md:mt-0">
            {experience.period}
          </div>
        </div>

        <div className="text-sm  font-medium text-slate-700 dark:text-slate-300 mb-3">
          {experience.company}
        </div>

        <p className="text-slate-600 dark:text-slate-300 mb-4">
          {experience.description}
        </p>

        <div>
          
          <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
            {experience.achievements.map((achievement, idx) => (
              <li key={idx}>{achievement}</li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

const ExperienceSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (typeof window === 'undefined' || !timelineRef.current || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "bottom center",
        scrub: true,
      },
    });

    tl.to(timelineRef.current, {
      backgroundPosition: "0% 100%",
      ease: "none",
      duration: 1,
    });

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      tl.kill();
    };
  }, [theme]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen py-20 relative"
      aria-labelledby="experience-heading"
    >
      <div className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `linear-gradient(to bottom, ${theme === 'dark' ? '#0f172a' : '#ffffff'}, ${theme === 'dark' ? '#1e293b' : '#f1f5f9'})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      <motion.div style={{ opacity }} className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2
            id="experience-heading"
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white"
          >
            Professional Journey
          </h2>
          <p className="mt-4 text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            A timeline of my career growth and key accomplishments.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <div
            ref={timelineRef}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 z-0"
            style={{
              backgroundImage: `linear-gradient(to bottom, transparent, ${theme === 'dark' ? '#4f46e5' : '#3b82f6'}, transparent)`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: '100% 200%',
              backgroundPosition: '0% 0%',
              boxShadow: `0 0 8px 1px ${theme === 'dark' ? 'rgba(99, 102, 241, 0.6)' : 'rgba(37, 99, 235, 0.4)'}`
            }}
          />

          <div className="relative z-10 space-y-12 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-16">
            {experienceData.map((experience, index) => (
              <TimelineNode key={experience.id} experience={experience} index={index} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ExperienceSection;
