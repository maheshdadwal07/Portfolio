import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const navLinks = [
  { name: 'Home', id: 'home', href: '#home' },
  { name: 'About', id: 'about', href: '#about' },
  { name: 'Projects', id: 'projects', href: '#projects' },
  { name: 'Beyond Code', id: 'beyond-code', href: '#beyond-code' },
  { name: 'Contact', id: 'contact', href: '#contact' },
];

const Navbar = ({ activeSection = 'home' }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
        scrolled
          ? 'bg-[#090909]/88 backdrop-blur-md border-b border-white/[0.06] py-3.5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
        {/* Minimal Editorial Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-serif italic text-[1.35rem] tracking-[-0.02em] text-[#F5F5F5] hover:opacity-85 transition-opacity select-none"
          aria-label="Mahesh Dadwal - Home"
        >
          mahesh<span className="text-[#D71920] not-italic">.</span>
        </a>

        {/* Centered Minimal Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative text-[0.78rem] font-medium tracking-[0.06em] lowercase transition-colors duration-200 py-1 ${
                  isActive ? 'text-[#F5F5F5]' : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D71920]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Minimal Resume Icon Button */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={portfolioData.personalInfo.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            title="View Resume"
            aria-label="View Resume"
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#F5F5F5] hover:border-[#D71920] hover:text-[#D71920] transition-colors duration-200"
          >
            <FileText size={15} strokeWidth={1.75} />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          className="md:hidden w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#F5F5F5] hover:border-[#D71920] transition-colors"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Full-Width Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-x-0 top-[68px] bottom-0 bg-[#090909]/98 backdrop-blur-xl border-t border-white/[0.06] z-[99] flex flex-col justify-between px-6 py-10 overflow-y-auto"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`flex items-center justify-between py-4 border-b border-white/[0.06] text-[1.45rem] font-medium tracking-[-0.02em] transition-colors ${
                      isActive ? 'text-[#F5F5F5]' : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span
                      className={`font-mono text-[0.7rem] tracking-[0.15em] ${
                        isActive ? 'text-[#D71920]' : 'text-[#71717A]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="pt-8 flex flex-col gap-4">
              <a
                href={portfolioData.personalInfo.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-pill-primary w-full py-3.5 text-[0.88rem]"
              >
                <FileText size={16} />
                View Resume
              </a>
              <p className="text-center font-mono text-[0.7rem] text-[#71717A] tracking-[0.08em]">
                {portfolioData.personalInfo.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
