import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { useTheme } from '../../hooks/useTheme';

const HeroSection: React.FC = () => {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* WebGL Background */}
      <div className="absolute inset-0 -z-10">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 15], fov: 60 }}>
          <color
            attach="background"
            args={[theme === 'dark' ? '#0f172a' : '#f8fafc']}
          />
          <fog
            attach="fog"
            args={[theme === 'dark' ? '#0f172a' : '#f8fafc', 10, 30]}
          />
          <HeroParticles />
          <HeroCameraAnimation />
        </Canvas>
      </div>

      {/* Hero Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* ✅ Name Line */}
          <motion.h2
            className="text-3xl md:text-5xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 dark:from-cyan-300 dark:to-blue-400"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Abhinav Kumar Sangi
          </motion.h2>

          {/* Role Title */}
          <div className="overflow-visible pr-2"> {/* or remove overflow-hidden from parent */}
             <motion.h1
                  id="hero-heading"
                  className="whitespace-nowrap overflow-visible
                  text-[clamp(1.75rem,6vw,3.5rem)]
                  font-bold mb-4 bg-clip-text text-transparent
                  bg-gradient-to-r from-blue-500 to-purple-600
                dark:from-cyan-400 dark:to-blue-500"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.8 }}
                >
                    Data Analyst
              </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            className={`text-xl md:text-2xl mb-8 drop-shadow-lg ${
              theme === 'dark' ? 'text-white/90' : 'text-black'
            }`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
          >
            Transforms raw data into clear, actionable business insights.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="#projects"
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 
                text-white font-medium py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.a>

            <motion.a
              href="#contact"
              className={`bg-white/10 backdrop-blur-sm border border-white/30 font-medium py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${
                theme === 'dark'
                  ? 'text-white hover:bg-white/20'
                  : 'text-black hover:bg-black/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: 1.5,
          repeat: Infinity,
          repeatType: 'reverse',
          repeatDelay: 0.5,
        }}
      >
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="flex flex-col items-center transition-colors 
            hover:text-white/100 text-white/80"
        >
          <span className="text-sm font-medium mb-2">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 bg-white rounded-full"
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop',
                ease: 'easeInOut',
              }}
            />
          </div>
        </a>
      </motion.div>
    </div>
  );
};

export default HeroSection;

// ----------------------------
// Helper: HeroParticles
// ----------------------------
function HeroParticles() {
  const points = React.useRef<THREE.Points>(null!);
  const { theme } = useTheme();
  const count = 5000;

  const positions = React.useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 30;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime() * 0.1;
    if (points.current) {
      points.current.rotation.x = Math.sin(time / 4) * 0.3;
      points.current.rotation.y = Math.sin(time / 2) * 0.2;
    }
  });

  return (
    <points
      ref={points}
      positions={positions}
      stride={3}
      frustumCulled={false}
    >
      <pointsMaterial
        attach="material"
        transparent
        color={theme === 'dark' ? '#88ccff' : '#0063ff'}
        size={0.05}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ----------------------------
// Helper: HeroCameraAnimation
// ----------------------------
function HeroCameraAnimation() {
  const { camera } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    camera.position.z = 15 + Math.sin(t * 0.2) * 0.5;
    camera.position.y = Math.sin(t * 0.1) * 0.5;
    camera.position.x = Math.cos(t * 0.1) * 0.5;
    camera.lookAt(0, 0, 0);
  });

  return null;
}
