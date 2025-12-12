import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const FooterSection: React.FC = () => {
  const { theme } = useTheme();
  const year = new Date().getFullYear();
  const logoRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const logoElement = logoRef.current;
    if (!logoElement) return;

    const interval = setInterval(() => {
      const angle = (Date.now() / 1000) % (Math.PI * 2);
      if (logoElement.firstChild instanceof SVGPathElement) {
        logoElement.firstChild.setAttribute('opacity', (0.7 + Math.sin(angle) * 0.3).toString());
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <Github className="w-5 h-5" />,
      href: 'https://github.com/sangi836'
    },
    
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-5 h-5" />,
      href: 'https://www.linkedin.com/in/abhinav-sangi/'
    },
  ];

  return (
    <footer className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className={`absolute inset-0 ${
          theme === 'dark' ? 'bg-slate-900' : 'bg-white'
        }`} />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-30" />
        <div
          className="absolute bottom-0 left-0 w-full h-40 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at center, ${
              theme === 'dark' ? 'rgba(99, 102, 241, 0.8)' : 'rgba(59, 130, 246, 0.8)'
            } 0%, transparent 70%)`,
            backgroundSize: '30% 100%',
            backgroundPosition: 'center bottom',
            backgroundRepeat: 'no-repeat',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 mb-12">
            {/* Logo and tagline */}
            <div>
              <div className="flex items-center mb-4">
                <motion.div
                  initial={{ rotate: -10, scale: 0.9 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut"
                  }}
                >
                  <svg
                    ref={logoRef}
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20 5L33.6603 15V35L20 25L6.33975 35V15L20 5Z"
                      fill="none"
                      stroke={theme === 'dark' ? '#818cf8' : '#3b82f6'}
                      strokeWidth="2"
                      opacity="0.7"
                    />
                  </svg>
                </motion.div>
                <span className="ml-3 text-xl font-bold text-slate-900 dark:text-white">
                  Abhinav Kumar Sangi
                </span>
              </div>

              <p className="text-slate-700 dark:text-slate-300">
                Analyzes data to uncover trends and support decisions.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {['Hero', 'About', 'Skills', 'Projects', 'Certifications', 'Contact'].map((link, index) => (
                  <li key={index}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">
                Connect
              </h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${social.name}`}
                    className={`p-3 rounded-full ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-slate-200 hover:bg-indigo-900/70 hover:text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-blue-100 hover:text-blue-800'
                    } transition-colors`}
                    whileHover={{ y: -5 }}
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      y: {
                        repeat: Infinity,
                        repeatType: "mirror",
                        duration: 2 + index * 0.2,
                        ease: "easeInOut",
                        delay: index * 0.2
                      },
                      default: { duration: 0.3 }
                    }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom center section */}
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center">
            
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              © {year} Abhinav Kumar Sangi. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
