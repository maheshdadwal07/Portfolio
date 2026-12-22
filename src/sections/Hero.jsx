import { motion } from 'framer-motion';
import { ArrowDown, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const railSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'beyond-code', label: 'Beyond Code' },
  { id: 'contact', label: 'Contact' },
];

const Hero = ({ activeSection = 'home' }) => {
  const { personalInfo } = portfolioData;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] bg-[#090909] flex flex-col justify-between overflow-x-clip"
    >
      {/* Subtle deep crimson ambient light behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[12%] right-[-5%] lg:right-[6%] w-[420px] sm:w-[560px] lg:w-[680px] h-[420px] sm:h-[560px] lg:h-[680px] rounded-full bg-[radial-gradient(circle,rgba(101,13,21,0.42)_0%,rgba(215,25,32,0.08)_38%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#090909] to-transparent z-[4]"
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 flex-1 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 pt-24 sm:pt-28 lg:pt-20 pb-8 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT: Minimal Typographic Identity */}
          <div className="lg:col-span-6 order-2 lg:order-1 pb-6 lg:pb-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-stretch gap-5 sm:gap-7"
            >
              {/* Crisp Vertical Accent Line (inspired by reference) */}
              <div
                aria-hidden="true"
                className="w-[1.5px] shrink-0 bg-gradient-to-b from-[#D71920] via-white/45 to-white/10 mt-2 mb-1"
              />

              <div className="min-w-0">
                <h1 className="text-[clamp(2.35rem,5.4vw,4.35rem)] font-semibold tracking-[-0.035em] leading-[1.04] text-[#F5F5F5]">
                  {personalInfo.name}
                  <span className="text-[#D71920]">.</span>
                </h1>

                <p className="mt-3 text-[clamp(0.92rem,1.4vw,1.1rem)] font-normal tracking-[0.015em] text-[#A1A1AA]">
                  Software Developer <span className="text-[#D71920] mx-1.5">|</span> Full Stack Developer
                </p>

                <p className="mt-5 text-[0.92rem] sm:text-[0.96rem] leading-[1.68] text-[#A1A1AA]/90 max-w-[420px]">
                  {personalInfo.shortIntro}
                </p>

                {/* Primary & Secondary Pill CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="btn-pill-primary"
                  >
                    View Projects
                  </button>
                  <a
                    href={personalInfo.resumeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill"
                  >
                    View Resume
                  </a>
                </div>

                {/* Minimal Social Icon Links */}
                <div className="mt-7 flex items-center gap-3">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub"
                    className="w-9 h-9 rounded-full border border-white/12 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#D71920] transition-colors duration-200"
                  >
                    <FaGithub size={15} />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                    className="w-9 h-9 rounded-full border border-white/12 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#D71920] transition-colors duration-200"
                  >
                    <FaLinkedinIn size={14} />
                  </a>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    aria-label="Send email"
                    title={personalInfo.email}
                    className="w-9 h-9 rounded-full border border-white/12 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#D71920] transition-colors duration-200"
                  >
                    <Mail size={15} strokeWidth={1.75} />
                  </a>
                  <span className="hidden sm:inline-block w-8 h-px bg-white/15 ml-1" aria-hidden="true" />
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="hidden sm:inline-block font-mono text-[0.72rem] text-[#71717A] hover:text-[#F5F5F5] transition-colors tracking-[0.02em]"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Actual Portrait Seamlessly Blended */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center lg:justify-end items-end"
          >
            <div className="relative w-full max-w-[330px] sm:max-w-[400px] lg:max-w-[540px] aspect-[3/4] mx-auto lg:mx-0 lg:-mr-6">
              {/* Atmospheric crimson rim halo blending behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 bg-[radial-gradient(ellipse_at_28%_48%,rgba(101,13,21,0.38)_0%,rgba(215,25,32,0.06)_42%,transparent_72%)]"
              />
              <img
                src="/images/mahesh-portrait.jpg"
                alt="Mahesh Dadwal - Software Developer and Full Stack Developer"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="relative z-10 w-full h-full object-cover object-top portrait-blend select-none"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Left Scroll Trigger (inspired by reference) */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 pb-8 lg:pb-10 flex items-center justify-between">
        <button
          type="button"
          onClick={() => scrollToSection('projects')}
          className="group inline-flex items-center gap-4 text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors cursor-pointer"
        >
          <span className="w-10 h-px bg-white/30 group-hover:w-14 group-hover:bg-[#D71920] transition-all duration-300" />
          <span className="text-[0.76rem] font-medium tracking-[0.08em] lowercase">
            view projects
          </span>
          <span className="w-8 h-8 rounded-full border border-white/25 group-hover:border-[#D71920] flex items-center justify-center transition-colors duration-300">
            <ArrowDown size={13} className="group-hover:translate-y-0.5 transition-transform duration-300" />
          </span>
        </button>

        <span className="hidden sm:inline-block font-mono text-[0.68rem] tracking-[0.16em] uppercase text-[#71717A]">
          {personalInfo.location}
        </span>
      </div>

      {/* Right Edge Vertical Navigation Rail (desktop, inspired by reference) */}
      <aside
        aria-label="Section progress"
        className="hidden xl:flex fixed right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3.5"
      >
        {railSections.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              title={sec.label}
              aria-label={`Scroll to ${sec.label}`}
              className="group p-1 cursor-pointer"
            >
              <span
                className={`block w-[2px] rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-6 bg-[#D71920]'
                    : 'h-3.5 bg-white/25 group-hover:bg-white/60 group-hover:h-4'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </section>
  );
};

export default Hero;
