import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

const Experience = () => {
  const { experience, education } = portfolioData;

  return (
    <section
      id="journey"
      className="relative z-10 w-full py-24 lg:py-32 border-t border-white/[0.06] bg-[#0C0C0C]"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div {...fadeUp(0)} className="mb-14">
          <div className="section-eyebrow mb-4">
            <span className="text-[#D71920]">05</span>
            <span>Experience &amp; Education</span>
          </div>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#F5F5F5]">
            The journey so far
            <span className="text-[#D71920]">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Experience Column */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 font-mono text-[0.72rem] tracking-[0.18em] uppercase text-[#A1A1AA] pb-4 border-b border-white/[0.08] mb-8">
              <Briefcase size={14} className="text-[#D71920]" />
              <span>Experience</span>
            </div>

            <div className="relative pl-6 border-l border-white/[0.1] space-y-10">
              {experience.map((item, idx) => (
                <motion.div key={item.id} {...fadeUp(0.08 * idx)} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#0C0C0C] border-2 border-[#D71920]"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="text-[1.12rem] font-semibold text-[#F5F5F5] tracking-[-0.015em]">
                      {item.role}
                    </h3>
                    <span className="font-mono text-[0.72rem] text-[#D71920] tracking-[0.06em]">
                      {item.duration}
                    </span>
                  </div>

                  <p className="text-[0.86rem] text-[#A1A1AA] mb-4">
                    {item.company} <span className="text-white/20 mx-1.5">·</span> {item.location}
                    {item.type && (
                      <>
                        <span className="text-white/20 mx-1.5">·</span>
                        <span className="font-mono text-[0.72rem] text-[#71717A]">{item.type}</span>
                      </>
                    )}
                  </p>

                  {item.points && item.points.length > 0 && (
                    <ul className="space-y-2.5">
                      {item.points.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-3 text-[0.86rem] text-[#A1A1AA] leading-[1.6]"
                        >
                          <span className="mt-2.5 w-2 h-[1px] bg-white/30 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 font-mono text-[0.72rem] tracking-[0.18em] uppercase text-[#A1A1AA] pb-4 border-b border-white/[0.08] mb-8">
              <GraduationCap size={14} className="text-[#D71920]" />
              <span>Education</span>
            </div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  {...fadeUp(0.1 * idx)}
                  className="bg-[#090909] border border-white/[0.08] p-7"
                >
                  <span className="font-mono text-[0.72rem] text-[#D71920] tracking-[0.08em]">
                    {edu.duration}
                  </span>
                  <h3 className="mt-2 text-[1.12rem] font-semibold text-[#F5F5F5] leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-[0.9rem] text-[#A1A1AA]">{edu.institution}</p>
                  <p className="text-[0.82rem] text-[#71717A]">{edu.location}</p>
                  <div className="mt-5 pt-4 border-t border-white/[0.07] font-mono text-[0.78rem] text-[#F5F5F5]">
                    {edu.score}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
