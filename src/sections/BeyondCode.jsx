import { motion } from 'framer-motion';
import { ArrowUpRight, Flame, Repeat, Target } from 'lucide-react';
import { FaInstagram, FaYoutube } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

const pillars = [
  {
    icon: Repeat,
    index: '01',
    title: 'Consistency',
    text: 'Showing up daily — whether shipping features, debugging tough problems, or completing a training session when motivation fades.',
  },
  {
    icon: Target,
    index: '02',
    title: 'Discipline',
    text: 'Structured habits build momentum. The same focus that keeps code clean and maintainable drives steady physical progress.',
  },
  {
    icon: Flame,
    index: '03',
    title: 'Self-Improvement',
    text: 'Measuring progress against yesterday. Treating both software engineering and personal fitness as long-term crafts.',
  },
];

const BeyondCode = ({ onOpenFitness }) => {
  const { personalInfo } = portfolioData;

  return (
    <section
      id="beyond-code"
      className="relative z-10 w-full py-24 lg:py-32 border-t border-white/[0.06] overflow-x-clip"
    >
      {/* Subtle deep-crimson ambient accent echoing the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[-10%] -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(101,13,21,0.28)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Editorial Heading & Philosophy */}
          <motion.div {...fadeUp(0)} className="lg:col-span-5">
            <div className="section-eyebrow mb-4">
              <span className="text-[#D71920]">06</span>
              <span>Personal Dimension</span>
            </div>

            <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#F5F5F5]">
              Beyond Code<span className="text-[#D71920]">.</span>
            </h2>

            <p className="mt-3 font-serif italic text-[1.2rem] text-[#D71920]">
              Discipline beyond development.
            </p>

            <p className="mt-6 text-[0.95rem] leading-[1.8] text-[#A1A1AA]">
              Outside of building full-stack applications and solving algorithmic problems, I stay grounded through strength training and fitness. It keeps my mind sharp, reinforces patience, and reminds me that meaningful results are earned through steady repetition rather than shortcuts.
            </p>

            {/* Links to existing Fitness site & socials */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {personalInfo.fitnessSite && (
                <a
                  href={personalInfo.fitnessSite}
                  onClick={(e) => {
                    if (onOpenFitness) {
                      e.preventDefault();
                      onOpenFitness();
                    }
                  }}
                  className="btn-pill"
                >
                  Fitness &amp; Transformation
                  <ArrowUpRight size={14} />
                </a>
              )}
              {personalInfo.instagram && (
                <a
                  href={personalInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="w-10 h-10 rounded-full border border-white/14 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#D71920] transition-colors"
                >
                  <FaInstagram size={15} />
                </a>
              )}
              {personalInfo.youtube && (
                <a
                  href={personalInfo.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  title="YouTube"
                  className="w-10 h-10 rounded-full border border-white/14 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#D71920] transition-colors"
                >
                  <FaYoutube size={16} />
                </a>
              )}
            </div>
          </motion.div>

          {/* Right: Minimal Three-Pillar Philosophy Ledger */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.index}
                  {...fadeUp(0.08 * idx)}
                  className="group py-8 flex items-start gap-5 sm:gap-7 hover:pl-2 transition-all duration-300"
                >
                  <div className="shrink-0 mt-1 flex items-center gap-3">
                    <span className="font-mono text-[0.7rem] text-[#D71920] tracking-[0.16em]">
                      {pillar.index}
                    </span>
                    <Icon
                      size={18}
                      strokeWidth={1.6}
                      className="text-[#71717A] group-hover:text-[#F5F5F5] transition-colors"
                    />
                  </div>
                  <div>
                    <h3 className="text-[1.12rem] font-semibold text-[#F5F5F5] tracking-[-0.015em]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[0.9rem] text-[#A1A1AA] leading-[1.7] max-w-[520px]">
                      {pillar.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeyondCode;
