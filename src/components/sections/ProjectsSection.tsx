import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { X } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

// -----------------------------------------------------------------------------
// Sample projects data
// -----------------------------------------------------------------------------
const projects = [
  {
    id: 1,
    title: "Immersive 3D Portfolio",
    description: "A three.js powered portfolio with interactive 3D elements and smooth animations.",
    tags: ["Three.js", "React", "GSAP", "WebGL"],
    imageUrl: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "E-Commerce Dashboard",
    description: "A full-featured admin dashboard with real-time analytics and inventory management.",
    tags: ["React", "TypeScript", "Tailwind", "Chart.js"],
    imageUrl: "https://images.pexels.com/photos/5076531/pexels-photo-5076531.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Interactive Data Visualization",
    description: "A dynamic data visualization tool for exploring complex datasets with intuitive controls.",
    tags: ["D3.js", "React", "SVG", "Canvas API"],
    imageUrl: "https://images.pexels.com/photos/7735699/pexels-photo-7735699.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "AR Product Viewer",
    description: "An augmented reality application for viewing products in real-world environments.",
    tags: ["WebXR", "Three.js", "React", "AR.js"],
    imageUrl: "https://images.pexels.com/photos/8728388/pexels-photo-8728388.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    demoUrl: "#",
    githubUrl: "#",
  },
];

// -----------------------------------------------------------------------------
// ProjectCard
// -----------------------------------------------------------------------------
interface ProjectCardProps {
  project: typeof projects[0];
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => (
  <motion.div
    className="relative flex-shrink-0 w-80 sm:w-96 md:w-[500px] rounded-xl overflow-hidden shadow-lg mx-4"
    whileHover={{ y: -10, transition: { duration: 0.3 } }}
    whileTap={{ scale: 0.98 }}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    onClick={onClick}
  >
    <div className="h-64 overflow-hidden">
      <img
        src={project.imageUrl}
        alt={`${project.title} preview`}
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
      />
    </div>

    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>

        <p className="text-white/80 mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-2 py-1 rounded-full bg-white/20 text-white"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          className="text-sm font-semibold text-white px-4 py-2 rounded-full bg-blue-600/80 hover:bg-blue-600 transition-colors"
          aria-label={`Learn more about ${project.title}`}
        >
          Learn More
        </button>
      </div>
    </div>
  </motion.div>
);

// -----------------------------------------------------------------------------
// ProjectDetail (modal)
// -----------------------------------------------------------------------------
const ProjectDetail: React.FC<{
  project: typeof projects[0];
  onClose: () => void;
}> = ({ project, onClose }) => {
  const { theme } = useTheme();

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Content */}
      <motion.div
        className={`relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl ${
          theme === 'dark' ? 'bg-slate-900' : 'bg-white'
        }`}
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
          aria-label="Close project details"
        >
          <X size={20} />
        </button>

        {/* Project image */}
        <div className="w-full h-64 md:h-80">
          <img
            src={project.imageUrl}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Project details */}
        <div className="p-6 md:p-8">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900 dark:text-white">
            {project.title}
          </h3>

          <p className="text-slate-700 dark:text-slate-300 mb-6 text-lg">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm font-medium px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Project features section - placeholder */}
          <div className="mb-8">
            <h4 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">
              Key Features
            </h4>
            <ul className="list-disc list-inside space-y-2 text-slate-700 dark:text-slate-300">
              <li>Responsive design for all device sizes</li>
              <li>Interactive elements with smooth animations</li>
              <li>Optimized performance with 90+ Lighthouse score</li>
              <li>Accessible to all users with full keyboard navigation</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
            >
              View Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              View Source Code
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// -----------------------------------------------------------------------------
// ProjectsSection
// -----------------------------------------------------------------------------
const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<
    typeof projects[0] | null
  >(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen py-20 relative"
      aria-labelledby="projects-heading"
    >
      {/* ---------- Matching About & Skills gradient ---------- */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 from-slate-50 via-blue-50 to-slate-100" />

      <motion.div
        style={{ opacity }}
        className="container mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2
            id="projects-heading"
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white"
          >
            Featured Projects
          </h2>
          <p className="mt-4 text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            Explore my recent work and creative experiments.
          </p>
        </motion.div>

        {/* Horizontal projects carousel */}
        <div
          className="flex items-center overflow-x-auto pb-8 pt-4 scrollbar-hide"
          style={{
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="snap-center flex-shrink-0 first:ml-8 last:mr-8"
              style={{ scrollSnapAlign: 'center' }}
            >
              <ProjectCard
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="flex justify-center mt-4">
          <motion.p
            className="text-sm text-slate-500 dark:text-slate-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="mr-2">←</span>
            Scroll horizontally to see more projects
            <span className="ml-2">→</span>
          </motion.p>
        </div>
      </motion.div>

      {/* Project detail modal */}
      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
};

export default ProjectsSection;
