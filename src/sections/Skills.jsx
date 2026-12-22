import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

const categories = [
  { key: 'frontend', label: 'Frontend', code: '01' },
  { key: 'backend', label: 'Backend', code: '02' },
  { key: 'database', label: 'Databases', code: '03' },
  { key: 'tools', label: 'Tools & Cloud', code: '04' },
  { key: 'concepts', label: 'CS Fundamentals', code: '05' },
];

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="relative z-10 w-full py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div {...fadeUp(0)} className="mb-14">
          <div className="section-eyebrow mb-4">
            <span className="text-[#D71920]">04</span>
            <span>Technical Skills</span>
          </div>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#F5F5F5]">
            Technologies I build with
            <span className="text-[#D71920]">.</span>
          </h2>
        </motion.div>

        <div className="border-t border-white/[0.08]">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.key}
              {...fadeUp(0.05 * idx)}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 border-b border-white/[0.08] items-start hover:bg-[#141414]/40 transition-colors px-1 sm:px-3"
            >
              <div className="md:col-span-4 flex items-center gap-4">
                <span className="font-mono text-[0.7rem] text-[#D71920] tracking-[0.14em]">
                  {cat.code}
                </span>
                <h3 className="text-[1.05rem] font-medium text-[#F5F5F5] tracking-[-0.01em]">
                  {cat.label}
                </h3>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2">
                {skills[cat.key].map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-[0.78rem] font-mono text-[#D4D4D8] bg-[#141414] border border-white/[0.08] hover:border-[#D71920]/60 hover:text-[#F5F5F5] transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
