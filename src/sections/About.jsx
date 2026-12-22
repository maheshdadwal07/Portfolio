import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

const About = () => {
  const { about, education, achievements, personalInfo } = portfolioData;
  const primaryEdu = education[0];

  return (
    <section id="about" className="relative z-10 w-full py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div {...fadeUp(0)} className="mb-14">
          <div className="section-eyebrow mb-4">
            <span className="text-[#D71920]">01</span>
            <span>About</span>
          </div>
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#F5F5F5]">
            Engineering with clarity
            <span className="text-[#D71920]">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Professional Introduction & Focus */}
          <motion.div {...fadeUp(0.08)} className="lg:col-span-7">
            <p className="text-[1.02rem] sm:text-[1.1rem] leading-[1.82] text-[#D4D4D8] font-light">
              {about.summary}
            </p>

            <div className="mt-10 pt-8 border-t border-white/[0.08]">
              <h3 className="font-mono text-[0.7rem] tracking-[0.18em] uppercase text-[#71717A] mb-5">
                Core Highlights
              </h3>
              <ul className="space-y-4">
                {about.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-[0.94rem] text-[#A1A1AA] leading-[1.6]">
                    <span className="mt-2.5 w-3 h-[1.5px] bg-[#D71920] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Structured Profile Ledger */}
          <motion.div {...fadeUp(0.16)} className="lg:col-span-5">
            <div className="bg-[#141414]/65 border border-white/[0.07] divide-y divide-white/[0.07]">
              {/* Education */}
              {primaryEdu && (
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 font-mono text-[0.68rem] tracking-[0.18em] uppercase text-[#D71920] mb-3">
                    <GraduationCap size={14} strokeWidth={1.75} />
                    <span>Education</span>
                  </div>
                  <p className="text-[0.98rem] font-medium text-[#F5F5F5] leading-snug">
                    {primaryEdu.degree}
                  </p>
                  <p className="mt-1 text-[0.86rem] text-[#A1A1AA]">
                    {primaryEdu.institution} · {primaryEdu.location}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.74rem] text-[#71717A]">
                    <span>{primaryEdu.duration}</span>
                    <span className="text-[#F5F5F5]">{primaryEdu.score}</span>
                  </div>
                </div>
              )}

              {/* Focus */}
              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2.5 font-mono text-[0.68rem] tracking-[0.18em] uppercase text-[#D71920] mb-3">
                  <Code2 size={14} strokeWidth={1.75} />
                  <span>Specialization</span>
                </div>
                <p className="text-[0.94rem] font-medium text-[#F5F5F5]">
                  {personalInfo.specialization}
                </p>
                <p className="mt-1 text-[0.84rem] text-[#A1A1AA] leading-relaxed">
                  REST APIs, JWT authentication, relational &amp; NoSQL databases, responsive interfaces, and Data Structures &amp; Algorithms.
                </p>
              </div>

              {/* Achievement */}
              {achievements.length > 0 && (
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 font-mono text-[0.68rem] tracking-[0.18em] uppercase text-[#D71920] mb-3">
                    <Award size={14} strokeWidth={1.75} />
                    <span>Recognition</span>
                  </div>
                  {achievements.map((ach) => (
                    <div key={ach.id}>
                      <p className="text-[0.94rem] font-medium text-[#F5F5F5]">{ach.title}</p>
                      <p className="mt-1 text-[0.84rem] text-[#A1A1AA] leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Location */}
              <div className="px-6 py-5 sm:px-7 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 font-mono text-[0.72rem] text-[#71717A]">
                  <MapPin size={13} className="text-[#D71920]" />
                  <span>{personalInfo.location}</span>
                </div>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#A1A1AA]">
                  Open to roles
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
