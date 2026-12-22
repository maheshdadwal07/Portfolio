import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import { useGithubStats } from '../hooks/useGithubStats';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

const Github = () => {
  const { personalInfo } = portfolioData;
  const githubUsername = personalInfo.github.split('/').pop() || 'maheshdadwal07';
  const stats = useGithubStats(githubUsername);

  return (
    <section id="github" className="relative z-10 w-full py-20 lg:py-24 border-t border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div
          {...fadeUp(0)}
          className="bg-[#111111] border border-white/[0.08] p-7 sm:p-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-7 border-b border-white/[0.08]">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.18em] uppercase text-[#A1A1AA] mb-2">
                <FaGithub size={14} className="text-[#D71920]" />
                <span>GitHub Activity</span>
              </div>
              <h3 className="text-[1.4rem] sm:text-[1.65rem] font-semibold tracking-[-0.025em] text-[#F5F5F5]">
                Consistent code &amp; public history
              </h3>
            </div>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-ghost self-start sm:self-center text-[0.76rem]"
            >
              github.com/{githubUsername}
              <ArrowUpRight size={14} />
            </a>
          </div>

          {stats.loading ? (
            <div className="py-12 text-center font-mono text-[0.8rem] text-[#71717A] animate-pulse">
              Loading GitHub activity...
            </div>
          ) : stats.error ? (
            <div className="py-10 text-center font-mono text-[0.8rem] text-[#A1A1AA]">
              Live GitHub metrics are temporarily unavailable. Visit{' '}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D71920] underline underline-offset-4"
              >
                GitHub
              </a>{' '}
              directly.
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              {/* Key Metrics */}
              <div className="lg:col-span-5 grid grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <div className="text-[1.75rem] sm:text-[2rem] font-semibold tracking-[-0.03em] text-[#F5F5F5] leading-none">
                    {stats.publicRepos}
                  </div>
                  <div className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#71717A]">
                    Repos
                  </div>
                </div>
                <div>
                  <div className="text-[1.75rem] sm:text-[2rem] font-semibold tracking-[-0.03em] text-[#F5F5F5] leading-none">
                    {stats.commits}
                  </div>
                  <div className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#71717A]">
                    Commits
                  </div>
                </div>
                <div>
                  <div className="text-[1.75rem] sm:text-[2rem] font-semibold tracking-[-0.03em] text-[#F5F5F5] leading-none">
                    {stats.recentEvents}
                  </div>
                  <div className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#71717A]">
                    Events
                  </div>
                </div>
              </div>

              {/* 14-Day Activity Bar Chart */}
              <div className="lg:col-span-7">
                <div className="flex items-center justify-between gap-2 mb-3 font-mono text-[0.68rem] tracking-[0.1em] uppercase">
                  <span className="text-[#71717A]">14-Day Activity</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[#A1A1AA]">{stats.activeDays} Active Days</span>
                    {stats.topLanguage && stats.topLanguage !== 'N/A' && (
                      <span className="inline-flex items-center gap-1.5 text-[#F5F5F5]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D71920]" />
                        {stats.topLanguage}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-end h-[56px] gap-1.5 pt-2 border-b border-white/[0.08] pb-1">
                  {stats.activityGraph.map((val, idx) => {
                    const maxVal = Math.max(...stats.activityGraph, 1);
                    const heightPercent = Math.max(8, (val / maxVal) * 100);
                    return (
                      <div
                        key={idx}
                        title={`${val} contributions`}
                        style={{ height: `${heightPercent}%` }}
                        className={`flex-1 transition-colors duration-200 ${
                          val > 0
                            ? 'bg-[#D71920]/70 hover:bg-[#D71920]'
                            : 'bg-white/[0.08] hover:bg-white/20'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Github;
