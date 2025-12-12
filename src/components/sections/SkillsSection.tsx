import React, { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sphere,
  Text,
  Environment,
  MeshDistortMaterial,
} from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";
import { useTheme } from "../../hooks/useTheme";

const skills = [
  { name: "React", position: [2, 1, 0], color: "#61DAFB" },
  { name: "TypeScript", position: [-1.5, 2, 1], color: "#3178C6" },
  { name: "JavaScript", position: [0, -2, 1.5], color: "#F7DF1E" },
  { name: "HTML5", position: [3, -1, -1], color: "#E34F26" },
  { name: "CSS3", position: [-2, 0, 2], color: "#1572B6" },
  { name: "Three.js", position: [0, 2.5, -1], color: "#000000" },
  { name: "Tailwind", position: [-3, -1.5, -0.5], color: "#38B2AC" },
  { name: "WebGL", position: [1.5, -2.5, -1], color: "#990000" },
  { name: "Node.js", position: [-1.5, -1, -2], color: "#339933" },
  { name: "GSAP", position: [2.5, 0, -2], color: "#88CE02" },
];

interface SkillNodeProps {
  skill: { name: string; position: number[]; color: string };
  orbitSpeed: number;
  orbitRadius: number;
  orbitAngle?: number;
  index: number;
  isHovered: boolean;
  onHover: (index: number | null) => void;
}

const SkillNode: React.FC<SkillNodeProps> = ({
  skill,
  orbitSpeed,
  orbitRadius,
  orbitAngle = 0,
  index,
  isHovered,
  onHover,
}) => {
  const nodeRef = useRef<THREE.Group>(null!);
  const { theme } = useTheme();
  const startAngle = index * ((Math.PI * 2) / skills.length);

  useFrame(({ clock }) => {
    if (!nodeRef.current) return;
    const time = clock.getElapsedTime();
    const speed = isHovered ? orbitSpeed * 0.2 : orbitSpeed;
    const angle = startAngle + time * speed + orbitAngle;

    nodeRef.current.position.x = Math.cos(angle) * orbitRadius;
    nodeRef.current.position.z = Math.sin(angle) * orbitRadius;
    nodeRef.current.position.y =
      Math.sin(time * 0.5 + index) * 0.5 + skill.position[1] * 0.5;
  });

  return (
    <group
      ref={nodeRef}
      onPointerOver={() => onHover(index)}
      onPointerOut={() => onHover(null)}
    >
      <Float
        speed={2}
        rotationIntensity={isHovered ? 0.5 : 2}
        floatIntensity={isHovered ? 1 : 3}
      >
        <Sphere args={[0.3, 16, 16]}>
          <MeshDistortMaterial
            color={skill.color}
            speed={isHovered ? 5 : 3}
            distort={isHovered ? 0.2 : 0.5}
            roughness={0.4}
            metalness={0.8}
            emissive={skill.color}
            emissiveIntensity={isHovered ? 0.5 : 0.2}
          />
        </Sphere>

        <Text
          position={[0, 0.6, 0]}
          fontSize={0.3}
          color={theme === "dark" ? "white" : "black"}
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/raleway/v19/1Ptxg8zYS_SKggPN4iEgvnHyvveLxVvaorCIPrcVIT9d0c8.woff"
        >
          {skill.name}
        </Text>
      </Float>
    </group>
  );
};

const CoreSphere: React.FC<{ theme: "light" | "dark" }> = ({ theme }) => {
  const coreRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (!coreRef.current) return;
    const t = clock.getElapsedTime();
    coreRef.current.scale.x = 1 + Math.sin(t) * 0.1;
    coreRef.current.scale.y = 1 + Math.sin(t + 1) * 0.1;
    coreRef.current.scale.z = 1 + Math.sin(t + 2) * 0.1;
  });

  return (
    <Sphere ref={coreRef} args={[1, 32, 32]}>
      <MeshDistortMaterial
        color={theme === "dark" ? "#4f46e5" : "#2563eb"}
        roughness={0.1}
        metalness={0.8}
        distort={0.3}
        speed={2}
        emissive={theme === "dark" ? "#4f46e5" : "#2563eb"}
        emissiveIntensity={0.6}
      />
    </Sphere>
  );
};

const SkillsOrbit: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);
  const { theme } = useTheme();

  return (
    <>
      <CoreSphere theme={theme} />
      {skills.map((skill, index) => (
        <SkillNode
          key={skill.name}
          skill={skill}
          orbitSpeed={0.2 - index * 0.01}
          orbitRadius={3 + (index % 3)}
          orbitAngle={index * (Math.PI / 5)}
          index={index}
          isHovered={hoveredSkill === index}
          onHover={setHoveredSkill}
        />
      ))}

      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Environment files="/textures/dikhololo_night_1k.hdr" background={false} />
    </>
  );
};

const SkillsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen relative py-20"
      aria-labelledby="skills-heading"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 from-slate-50 via-blue-50 to-slate-100" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2
            id="skills-heading"
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white"
          >
            Technical Skills
          </h2>
          <p className="mt-4 text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            Hover over each bubble to see it slow down and highlight.
          </p>
        </motion.div>

        <motion.div
          style={{ opacity, scale }}
          className="w-full h-[500px] md:h-[600px]"
        >
          <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
            <Suspense fallback={null}>
              <SkillsOrbit />
            </Suspense>
          </Canvas>
        </motion.div>

        <div className="md:hidden mt-8">
          <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-4">
            Skills List
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="bg-white/20 dark:bg-slate-800/50 backdrop-blur-sm p-3 rounded-lg border border-slate-200 dark:border-slate-700"
                style={{ borderLeft: `4px solid ${skill.color}` }}
              >
                <span className="font-medium text-slate-800 dark:text-white">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;
