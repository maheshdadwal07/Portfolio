import { portfolioData } from '../data/portfolioData';

const Footer = ({ onOpenFitness }) => {
  const { personalInfo } = portfolioData;

  return (
    <footer className="relative z-10 w-full bg-[#090909] border-t border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <a
            href="#home"
            className="font-serif italic text-[1.2rem] text-[#F5F5F5]"
          >
            mahesh<span className="text-[#D71920] not-italic">.</span>
          </a>
          <span className="hidden sm:inline-block w-px h-3.5 bg-white/15" aria-hidden="true" />
          <p className="font-mono text-[0.72rem] text-[#71717A]">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All Rights Reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[0.72rem] text-[#A1A1AA]">
          <a
            href={personalInfo.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F5F5F5] transition-colors"
          >
            Resume
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F5F5F5] transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F5F5F5] transition-colors"
          >
            LinkedIn
          </a>
          {personalInfo.personalHub && (
            <a
              href={personalInfo.personalHub}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D71920] transition-colors"
            >
              Personal Hub
            </a>
          )}
          {personalInfo.fitnessSite && (
            <a
              href={personalInfo.fitnessSite}
              onClick={(e) => {
                if (onOpenFitness) {
                  e.preventDefault();
                  onOpenFitness();
                }
              }}
              className="hover:text-[#D71920] transition-colors"
            >
              Fitness
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
