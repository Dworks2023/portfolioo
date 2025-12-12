import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, PerspectiveCamera, Float, OrbitControls } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import * as THREE from 'three';
import icon from '../../assets/profile.png';

// Placeholder 3D Hologram component
const HologramCard = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  // Use a simplistic 3D shape instead of loading an external model
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.5;
    meshRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
  });

  // Get theme
  const { theme } = useTheme();
  const emissiveColor = theme === 'dark' ? [0.1, 0.5, 1] : [0, 0.3, 0.8];

  return (
    <Float rotationIntensity={0.5} floatIntensity={1.5} speed={2}>
      <mesh ref={meshRef} scale={1.2}>
        <octahedronGeometry args={[1, 1]} />
        <meshStandardMaterial 
          color={theme === 'dark' ? "#60a5fa" : "#3b82f6"} 
          emissive={new THREE.Color(emissiveColor[0], emissiveColor[1], emissiveColor[2])}
          emissiveIntensity={0.8}
          metalness={0.8}
          roughness={0.2}
          wireframe={true}
        />
      </mesh>
    </Float>
  );
};

const AboutSection: React.FC = () => {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, 100]);

  // About content
  const aboutData = {
    title: "About Me",
    description: "I specialize in transforming complex data into actionable intelligence, leveraging 4+ years of expertise in analytics, data engineering, and visualization. Skilled in building ETL pipelines, predictive models, and interactive dashboards that accelerate decision-making.",
    details: [
      "Automated AI-driven reporting workflows to streamline insights delivery.",
      "Built advanced Power BI dashboards to enhance planning and resource use.",
      "Developed scalable ETL pipelines in GCP to ensure high data integrity.",
      "Created predictive models and dashboards to enable smarter decision-making."
    ]
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen relative py-20 flex items-center"
      aria-labelledby="about-heading"
    >
      <div className="absolute inset-0 -z-10">
        <div className={`absolute inset-0 bg-gradient-to-br ${
          theme === 'dark' 
            ? 'from-slate-900 via-slate-800 to-slate-900' 
            : 'from-slate-50 via-blue-50 to-slate-100'
        }`} />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           {/* ──────────────────────────────────────────────── */}
          {/* Profile image replaces the old 3D Hologram card  */}
          {/* ──────────────────────────────────────────────── */}
          <motion.div
            className="relative h-[400px] w-full overflow-hidden rounded-2xl shadow-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <img
              src={icon}
              alt="Profile"
              className="h-full w-full object-cover"
            />
            {/* optional decorative fade edges */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute top-0 left-0 h-1/2 w-full bg-gradient-to-b from-black/30 to-transparent dark:from-white/10" />
              <div className="absolute bottom-0 left-0 h-1/2 w-full bg-gradient-to-t from-black/30 to-transparent dark:from-white/10" />
            </div>
          </motion.div>
          
          {/* Content */}
          <motion.div
            style={{ opacity, y }}
            className="space-y-6 text-left"
          >
            <motion.h2 
              id="about-heading"
              className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              {aboutData.title}
            </motion.h2>
            
            <motion.p 
              className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              {aboutData.description}
            </motion.p>
            
            <motion.ul 
              className="space-y-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {aboutData.details.map((detail, index) => (
                <motion.li 
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span className="text-blue-500 mr-2">•</span>
                  <span className="text-slate-600 dark:text-slate-300">{detail}</span>
                </motion.li>
              ))}
            </motion.ul>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="pt-6"
            >
              <a 
                href="#contact" 
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300"
              >
                Let's Connect
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;