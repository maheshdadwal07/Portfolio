import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { useGithubStats } from '../hooks/useGithubStats';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const Github = () => {
  const { personalInfo } = portfolioData;
  const githubUsername = personalInfo.github.split('/').pop() || 'maheshdadwal07';

  const stats = useGithubStats(githubUsername);

  return (
    <section id="github" className="py-28 relative z-10 w-full">
      <div className="max-w-[1160px] mx-auto px-8 w-full">
        
        <motion.div {...fadeUp(0)}>
          <div className="section-label">Activity</div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em] mb-[0.6rem]">
            GitHub presence
          </h2>
          <p className="text-[0.95rem] text-text-muted mb-12 max-w-[480px]">
            Consistent commits, open source contributions, and public project history.
          </p>
        </motion.div>

        <motion.div {...fadeUp(0.1)} className="max-w-2xl mx-auto">
          
          <div className="bg-card-primary border border-[rgba(255,255,255,0.07)] rounded-[16px] p-6 sm:p-8 flex flex-col gap-6">
            
            {stats.loading ? (
               <div className="text-center text-text-muted py-12 text-sm font-mono animate-pulse">Fetching GitHub data...</div>
            ) : stats.error ? (
               <div className="text-center text-[#f87171] py-12 text-sm font-mono">GitHub data temporarily unavailable</div>
            ) : (
               <>
                <div className="grid grid-cols-3 gap-3">
                  <div className="flex flex-col bg-[rgba(255,255,255,0.02)] p-4 rounded-xl border border-[rgba(255,255,255,0.04)]">
                    <span className="text-[1.2rem] font-bold text-text-main">{stats.publicRepos}</span>
                    <span className="text-[0.7rem] text-text-muted font-mono uppercase tracking-wider mt-1">Repos</span>
                  </div>
                  <div className="flex flex-col bg-[rgba(255,255,255,0.02)] p-4 rounded-xl border border-[rgba(255,255,255,0.04)]">
                    <span className="text-[1.2rem] font-bold text-text-main">{stats.commits}</span>
                    <span className="text-[0.7rem] text-text-muted font-mono uppercase tracking-wider mt-1">Commits</span>
                  </div>
                  <div className="flex flex-col bg-[rgba(255,255,255,0.02)] p-4 rounded-xl border border-[rgba(255,255,255,0.04)]">
                    <span className="text-[1.2rem] font-bold text-text-main">{stats.recentEvents}</span>
                    <span className="text-[0.7rem] text-text-muted font-mono uppercase tracking-wider mt-1">Contributions</span>
                  </div>
                </div>

                <div className="mt-2">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[0.75rem] text-text-muted font-mono">14-Day Activity</span>
                    <span className="text-[0.75rem] text-accent-secondary font-mono">{stats.activeDays} Active Days</span>
                  </div>
                  <div className="flex items-end justify-between h-[60px] gap-1.5 pt-2 border-b border-[rgba(255,255,255,0.05)] pb-1">
                    {stats.activityGraph.map((val, idx) => {
                      const maxVal = Math.max(...stats.activityGraph, 1);
                      const heightPercent = Math.max(10, (val / maxVal) * 100);
                      return (
                        <div 
                          key={idx} 
                          className="flex-1 bg-[rgba(99,102,241,0.3)] hover:bg-[rgba(99,102,241,0.8)] transition-all duration-300 rounded-t-[3px]"
                          style={{ height: `${heightPercent}%` }}
                          title={`${val} contributions`}
                        ></div>
                      );
                    })}
                  </div>
                </div>
               </>
            )}

            <div className="flex items-center justify-between mt-2 pt-6 border-t border-[rgba(255,255,255,0.05)]">
              <div className="flex flex-col gap-1">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-accent-secondary font-bold text-[0.8rem] hover:underline flex items-center gap-2">
                  github.com/{githubUsername}
                </a>
                <div className="font-mono text-[0.65rem] text-text-muted">
                  Active since 2022
                </div>
              </div>
              {stats.topLanguage && stats.topLanguage !== 'N/A' && !stats.loading && !stats.error && (
                <div className="text-[0.7rem] font-mono px-2.5 py-1 rounded bg-[rgba(255,255,255,0.04)] text-text-muted border border-[rgba(255,255,255,0.07)]">
                  <span className="w-2 h-2 inline-block rounded-full bg-accent-teal mr-2"></span>
                  {stats.topLanguage}
                </div>
              )}
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Github;
