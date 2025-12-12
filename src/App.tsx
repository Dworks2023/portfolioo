// src/App.tsx
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import Home from './components/Home';
import Header from './components/Header';
import { ThemeContext } from './contexts/ThemeContext';
import GlobalRippleEffect from './components/effects/GlobalRippleEffect';
import CertificationsSection from './components/sections/CertificationsSection';

function App() {
  /* ───────────────────────────────
     DEFAULT THEME →  'dark'
     You can still switch to light with the toggle button.
  ─────────────────────────────── */
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  /* ---------------- ripple state ---------------- */
  const [ripples, setRipples] = useState<
    Array<{ id: number; x: number; y: number; size: number }>
  >([]);
  const [rippleCount, setRippleCount] = useState(0);

  /* -------------- apply theme to <html> -------------- */
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  /* -------------- helpers -------------- */
  const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));

  const handleGlobalClick = (e: React.MouseEvent) => {
    const newRipple = {
      id: Date.now(), // instead of rippleCount
      x: e.clientX,
      y: e.clientY,
      size: Math.max(window.innerWidth, window.innerHeight) * 0.3,
    };
    setRipples(r => [...r, newRipple]);
    setRippleCount(c => c + 1);

    setTimeout(() => {
      setRipples(r => r.filter(rpl => rpl.id !== newRipple.id));
    }, 1000);
  };

  /* -------------- JSX -------------- */
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="relative overflow-hidden" onClick={handleGlobalClick}>
        {/* THEME TOGGLE – bottom-right */}
        <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50">
          <motion.button
            onClick={e => {
              e.stopPropagation();
              toggleTheme();
            }}
            className="bg-white/10 dark:bg-black/20 backdrop-blur-md p-3 rounded-full shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'light' ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="text-amber-500 w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="text-indigo-300 w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* main layout */}
        <Header />
        <Home />

        {/* click ripples */}
        <GlobalRippleEffect ripples={ripples} />

        {/* accessibility skip link */}
        <a
          href="#main-content"
          className="fixed top-4 left-4 bg-blue-600 text-white p-3 rounded-md transform -translate-y-20 focus:translate-y-0 transition-transform z-50"
        >
          Skip to content
        </a>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
