import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Maximize2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import ProjectPreviewModal from '../components/ProjectPreviewModal';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

const Projects = ({ onOpenProject }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const { projects } = portfolioData;

  const handleOpen = (index) => {
    if (onOpenProject) {
      onOpenProject(index);
    } else {
      setSelectedIndex(index);
    }
  };

  return (
    <section id="projects" className="relative z-10 w-full py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div
          {...fadeUp(0)}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <div className="section-eyebrow mb-4">
              <span className="text-[#D71920]">02</span>
              <span>Selected Work</span>
            </div>
            <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#F5F5F5]">
              Featured Projects
              <span className="text-[#D71920]">.</span>
            </h2>
          </div>

          <p className="text-[0.92rem] text-[#A1A1AA] max-w-[400px] leading-relaxed">
            Click any project to launch an interactive preview without leaving the portfolio — switch between live sites and full technical details seamlessly.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              {...fadeUp(0.08 * index)}
              onClick={() => handleOpen(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpen(index);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Preview ${project.title}`}
              className="group flex flex-col bg-[#111111] border border-white/[0.08] hover:border-[#D71920]/45 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71920] overflow-hidden"
            >
              {/* Preview Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414] border-b border-white/[0.06]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                />
                {/* Subtle dark editorial vignette for cohesive integration */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-[#090909]/10 to-[#090909]/15 transition-opacity duration-300 group-hover:from-[#090909]/90" />

                {/* Top Index & Live Indicator */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.68rem] tracking-[0.14em] text-[#F5F5F5] bg-[#090909]/75 backdrop-blur-sm border border-white/10 px-2 py-0.5">
                    0{index + 1}
                  </span>
                  {project.liveLink ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[#F5F5F5] bg-[#090909]/80 backdrop-blur-sm border border-[#D71920]/40 px-2.5 py-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D71920]" />
                      Live
                    </span>
                  ) : (
                    <span className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[#A1A1AA] bg-[#090909]/80 backdrop-blur-sm border border-white/10 px-2.5 py-0.5">
                      {project.deployment}
                    </span>
                  )}
                </div>

                {/* Hover Preview Prompt */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#090909]/90 border border-[#D71920]/70 text-[0.76rem] font-medium tracking-[0.04em] text-[#F5F5F5] backdrop-blur-sm">
                    <Maximize2 size={13} className="text-[#D71920]" />
                    {project.liveLink ? 'Preview Live Site' : 'Inspect Project'}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[#D71920]">
                    {project.category}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#71717A] group-hover:text-[#D71920] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>

                <h3 className="text-[1.12rem] font-semibold tracking-[-0.02em] text-[#F5F5F5] leading-snug">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-[0.86rem] text-[#A1A1AA] leading-[1.6] line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack (clean, restrained) */}
                <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-[0.66rem] px-2 py-0.5 bg-[#090909] border border-white/[0.08] text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="font-mono text-[0.66rem] px-2 py-0.5 text-[#71717A]">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>

                {/* Action Row */}
                <div className="mt-auto pt-5 flex items-center gap-4 border-t border-white/[0.07]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpen(index);
                    }}
                    className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-[#F5F5F5] hover:text-[#D71920] transition-colors cursor-pointer"
                  >
                    <Eye size={14} className="text-[#D71920]" />
                    {project.liveLink ? 'Live Demo' : 'View Details'}
                  </button>

                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors ml-auto"
                    >
                      <FaGithub size={14} />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Local fallback preview modal when Projects is rendered standalone */}
      {!onOpenProject && (
        <ProjectPreviewModal
          projects={projects}
          activeIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
          onNavigate={(nextIdx) => setSelectedIndex(nextIdx)}
        />
      )}
    </section>
  );
};

export default Projects;
