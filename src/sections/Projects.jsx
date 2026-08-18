import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const Projects = () => {
  const [filter, setFilter] = useState('all');
  
  return (
    <section id="projects" className="py-28 relative z-10 w-full">
      <div className="max-w-[1160px] mx-auto px-8 w-full">
        <motion.div {...fadeUp(0)}>
          <div className="section-label">Featured Work</div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em] mb-[0.6rem]">
            Projects that<br />ship to production
          </h2>
          <p className="text-[0.95rem] text-text-muted max-w-[480px] mb-10">
            End-to-end applications built with real architecture decisions, auth systems, and deployment pipelines.
          </p>
        </motion.div>



        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {portfolioData.projects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-card-primary border border-[rgba(255,255,255,0.07)] rounded-[16px] overflow-hidden cursor-pointer transition-all hover:border-[rgba(99,102,241,0.3)] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] relative group"
              >
                <div className="absolute inset-0 rounded-[16px] bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.06),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-0"></div>
                
                {/* Project Image */}
                <div className="relative w-full h-[230px] overflow-hidden z-10 border-b border-[rgba(255,255,255,0.07)] bg-[#0a1628]">
                  <img 
                    src={project.image} 
                    alt={project.imageAlt} 
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      project.id === 'midnight-cravings' 
                        ? 'object-contain object-center p-2' 
                        : project.id === 'hirehub'
                        ? 'object-contain object-center p-3'
                        : project.id === 'studysmart-ai'
                        ? 'object-contain object-center p-3'
                        : 'object-cover object-top'
                    }`}
                  />
                  {/* Subtle darkening overlay to integrate bright screenshots into dark theme */}
                  <div className="absolute inset-0 bg-[#0a1628]/5 pointer-events-none mix-blend-multiply"></div>
                </div>

                <div className="p-5 relative z-10">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-[1rem] font-bold tracking-[-0.02em]">{project.title}</div>
                      <div className="inline-block text-[0.62rem] font-mono text-accent-secondary bg-[rgba(99,102,241,0.1)] px-2 py-0.5 rounded-full mt-1">
                        {project.category || 'Full Stack'}
                      </div>
                    </div>
                  </div>
                  <p className="text-[0.8rem] text-text-muted mb-3 line-clamp-2 leading-[1.5]">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="text-[0.65rem] font-mono px-2 py-0.5 rounded-[4px] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.07)] text-text-muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2 rounded-[7px] text-[0.75rem] font-semibold transition-all bg-accent-primary text-white hover:bg-accent-secondary">
                        Live Demo
                      </a>
                    )}
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2 rounded-[7px] text-[0.75rem] font-semibold transition-all border border-[rgba(255,255,255,0.07)] text-text-muted hover:border-accent-primary hover:text-accent-secondary">
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;
