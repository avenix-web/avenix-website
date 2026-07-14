import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiSun, FiMoon, FiArrowRight } from 'react-icons/fi';
import { NAV_LINKS, COMPANY } from '../../data/siteData';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { cn } from '../../utils/cn';

export default function Navbar({ isDark, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const { activeId, scrolled } = useScrollSpy(NAV_LINKS.map((l) => l.id));

  const handleLinkClick = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full transition-all duration-500',
        scrolled ? 'glass shadow-soft py-3' : 'bg-transparent py-6',
      )}
    >
      <nav className="section-container flex items-center justify-between">
        <a href="#home" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }} className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-lg font-bold text-white shadow-glow">
            A
          </span>
          <span className="text-lg font-bold tracking-tight">{COMPANY.shortName}<span className="text-brand-blue-500">.</span></span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => { e.preventDefault(); handleLinkClick(link.id); }}
              className={cn(
                'relative text-sm font-medium transition-colors duration-300',
                activeId === link.id
                  ? 'text-brand-blue-600 dark:text-brand-blue-400'
                  : 'text-brand-ink-900/70 hover:text-brand-blue-600 dark:text-white/70 dark:hover:text-white',
              )}
            >
              {link.label}
              {activeId === link.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-brand-gradient"
                />
              )}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-ink-900/10 text-brand-ink-900/70 transition hover:border-brand-blue-600/40 hover:text-brand-blue-600 dark:border-white/10 dark:text-white/70"
          >
            {isDark ? <FiSun /> : <FiMoon />}
          </button>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleLinkClick('contact'); }}
            className="btn-primary group !py-3 !px-6 text-sm"
          >
            Get Started
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-ink-900/10 dark:border-white/10 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass overflow-hidden lg:hidden"
          >
            <div className="section-container flex flex-col gap-5 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(link.id); }}
                  className="text-base font-medium text-brand-ink-900/80 dark:text-white/80"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={toggleTheme}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-ink-900/10 dark:border-white/10"
                >
                  {isDark ? <FiSun /> : <FiMoon />}
                </button>
                <a href="#contact" onClick={(e) => { e.preventDefault(); handleLinkClick('contact'); }} className="btn-primary !py-3 !px-6 text-sm">
                  Get Started
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
