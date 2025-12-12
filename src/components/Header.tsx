// src/components/Header.tsx
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme'; // used for light/dark styling

const menuItems = [
  { title: 'Home', href: '#hero' },
  { title: 'About', href: '#about' },
  { title: 'Skills', href: '#skills' },
  { title: 'Projects', href: '#projects' },
  { title: 'Experience', href: '#experience' },
  { title: 'Certifications', href: '#certifications' },
  { title: 'Contact', href: '#contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<string>('Home');
  const { theme } = useTheme();
  const { scrollY } = useScroll();

  /* ---------- dynamic background & text colors based on scroll ---------- */
  const lightBg = useTransform(
    scrollY,
    [0, 200],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.8)']
  );
  const darkBg = useTransform(
    scrollY,
    [0, 200],
    ['rgba(15, 23, 42, 0)', 'rgba(15, 23, 42, 0.8)']
  );
  const lightText = useTransform(scrollY, [0, 200], ['#000', '#000']);
  const darkText = useTransform(scrollY, [0, 200], ['#fff', '#fff']);

  const backgroundColor = theme === 'dark' ? darkBg : lightBg;
  const textColor = theme === 'dark' ? darkText : lightText;

  /* ---------- accessibility helpers ---------- */
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleClick = (title: string) => {
    setActiveItem(title);
    setIsOpen(false);
  };

  return (
    <motion.header
      className="fixed w-full z-40 backdrop-blur-sm transition-all duration-300 py-4 px-6 md:px-12"
      style={{ backgroundColor, color: textColor }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* ---------- Logo ---------- */}
        <motion.div
          className="text-2xl font-bold"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span
            className={`bg-clip-text text-transparent ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-cyan-300 to-blue-500'
                : 'bg-gradient-to-r from-purple-500 to-blue-500'
            }`}
          >
            AKS
          </span>
        </motion.div>

        {/* ---------- Desktop nav ---------- */}
        <motion.nav
          className="hidden md:flex space-x-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, staggerChildren: 0.1, delayChildren: 0.2 }}
        >
          {menuItems.map((item, i) => {
            const isActive = activeItem === item.title;
            return (
              <motion.a
                key={item.title}
                href={item.href}
                onClick={() => handleClick(item.title)}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  theme === 'dark'
                    ? isActive
                      ? 'text-blue-400'
                      : 'text-white hover:text-blue-400'
                    : isActive
                    ? 'text-blue-600'
                    : 'text-black hover:text-blue-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              >
                {item.title}
              </motion.a>
            );
          })}
        </motion.nav>

        {/* ---------- Mobile hamburger (only shows when menu is closed) ---------- */}
        <div className="flex md:hidden">
          {!isOpen && (
            <motion.button
              onClick={() => setIsOpen(true)}
              className={`hover:${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-expanded={isOpen}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </motion.button>
          )}
        </div>
      </div>

      {/* ---------- Mobile slide-out ---------- */}
      <AnimatedMobileMenu
        isOpen={isOpen}
        menuItems={menuItems}
        activeItem={activeItem}
        onItemClick={handleClick}
        closeMenu={() => setIsOpen(false)}
      />
    </motion.header>
  );
};

/* ---------------------------------------------------------------------- */

interface AnimatedMobileMenuProps {
  isOpen: boolean;
  menuItems: { title: string; href: string }[];
  activeItem: string;
  onItemClick: (t: string) => void;
  closeMenu: () => void;
}

const AnimatedMobileMenu: React.FC<AnimatedMobileMenuProps> = ({
  isOpen,
  menuItems,
  activeItem,
  onItemClick,
  closeMenu,
}) => {
  const { theme } = useTheme();

  return (
    <motion.div
      className="fixed inset-0 z-50 md:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: isOpen ? 1 : 0 }}
      style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
    >
      {/* backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        onClick={closeMenu}
      />

      {/* slide panel (no background on the top bar where the header X used to be) */}
      <motion.div
        className="absolute right-0 top-0 bottom-0 w-64 shadow-xl"
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      >
        <div className="flex flex-col h-full py-6 px-4">
          {/* -------- Close (X) button inside the panel -------- */}
          <div className="flex justify-end mb-8">
            <motion.button
              onClick={closeMenu}
              className={`hover:${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Close menu"
            >
              <X size={24} />
            </motion.button>
          </div>

          {/* -------- Only this <nav> has the solid background -------- */}
          <nav
            className={`flex flex-col space-y-4 p-4 rounded-md ${
              theme === 'dark' ? 'bg-slate-800' : 'bg-gray-100'
            }`}
          >
            {menuItems.map((item, i) => {
              const isActive = activeItem === item.title;
              return (
                <motion.a
                  key={item.title}
                  href={item.href}
                  onClick={() => onItemClick(item.title)}
                  className={`py-2 px-4 text-lg font-medium rounded-md transition-colors ${
                    isActive
                      ? theme === 'dark'
                        ? 'text-blue-400'
                        : 'text-blue-600'
                      : theme === 'dark'
                      ? 'text-white hover:bg-indigo-900/20 hover:text-white'
                      : 'text-black hover:bg-blue-100 hover:text-blue-600'
                  }`}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : 20 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                >
                  {item.title}
                </motion.a>
              );
            })}
          </nav>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Header;
