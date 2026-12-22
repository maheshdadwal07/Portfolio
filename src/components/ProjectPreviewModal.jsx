import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  ExternalLink,
  AlertCircle,
  Globe,
  FileCode2,
  CheckCircle2,
  Server,
  Wrench,
  RotateCcw,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const formatIndex = (idx) => String(idx + 1).padStart(2, '0');

const getFullscreenElement = () =>
  document.fullscreenElement || document.webkitFullscreenElement || null;

const exitBrowserFullscreen = async () => {
  try {
    if (document.fullscreenElement && document.exitFullscreen) {
      await document.exitFullscreen();
    } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
      await document.webkitExitFullscreen();
    }
  } catch {
    // Ignore errors when fullscreen was already exited by the browser
  }
};

const requestElementFullscreen = async (el) => {
  if (!el) return false;
  try {
    if (el.requestFullscreen) {
      await el.requestFullscreen();
      return true;
    }
    if (el.webkitRequestFullscreen) {
      await el.webkitRequestFullscreen();
      return true;
    }
  } catch {
    return false;
  }
  return false;
};

const IframePreview = ({ project, onSwitchToDetails }) => {
  const [status, setStatus] = useState('loading'); // 'loading' | 'loaded' | 'fallback'
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setStatus((curr) => (curr === 'loading' ? 'fallback' : curr));
    }, 6500);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [project.liveLink]);

  const handleLoad = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStatus('loaded');
  };

  const handleError = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStatus('fallback');
  };

  if (status === 'fallback') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 text-center bg-[#090909]">
        <div className="w-12 h-12 rounded-full border border-[#D71920]/40 bg-[#D71920]/10 flex items-center justify-center text-[#D71920] mb-5">
          <AlertCircle size={22} />
        </div>
        <h4 className="text-[1.15rem] font-semibold text-[#F5F5F5]">
          Embedded preview unavailable
        </h4>
        <p className="mt-2 max-w-[440px] text-[0.88rem] text-[#A1A1AA] leading-relaxed">
          This site restricts iframe embedding (X-Frame-Options or CSP) or took too long to respond. You can open the live project directly or explore its case details below.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a href={project.liveLink} className="btn-pill-primary">
            <ExternalLink size={15} />
            Open Project
          </a>
          <button
            type="button"
            onClick={onSwitchToDetails}
            className="btn-pill-ghost"
          >
            View Project Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1 min-h-0 w-full bg-[#0A0A0A] flex flex-col">
      {status === 'loading' && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#090909] px-6 text-center pointer-events-none">
          <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-[#D71920] animate-spin mb-4" />
          <p className="text-[0.9rem] font-medium text-[#F5F5F5]">
            Loading {project.title}
          </p>
          <p className="mt-1 font-mono text-[0.72rem] text-[#71717A] break-all">
            {project.liveLink}
          </p>
        </div>
      )}

      {/* Deliberately omit allow-top-navigation so embedded links cannot hijack the portfolio tab,
          and omit allowFullScreen so the iframe cannot steal fullscreen away from the modal controls. */}
      <iframe
        src={project.liveLink}
        title={project.title}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals allow-downloads"
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={handleLoad}
        onError={handleError}
        className="flex-1 w-full h-full border-0 bg-white"
      />

      {/* Thin fallback strip in case the target blocks embedding silently */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-[#111111] border-t border-white/[0.08] text-[0.72rem] text-[#A1A1AA]">
        <span className="truncate">
          Preview not showing or blocked by site security headers?
        </span>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={project.liveLink}
            className="inline-flex items-center gap-1 font-medium text-[#F5F5F5] hover:text-[#D71920] transition-colors"
          >
            <ExternalLink size={12} />
            Open Project
          </a>
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
            >
              <FaGithub size={12} />
              Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectDetailsView = ({ project }) => (
  <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-9">
    <div className="max-w-[1040px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
      {/* Left: High-res Screenshot & Actions */}
      <div className="lg:col-span-6">
        {project.image ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-[#141414]">
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              className="w-full h-full object-cover object-top scale-[1.01]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5"
            />
          </div>
        ) : (
          <div className="relative aspect-[16/10] w-full rounded-lg border border-white/[0.08] bg-[#141414] flex flex-col items-center justify-center p-6 text-center">
            <Globe size={28} className="text-[#D71920] mb-3" />
            <p className="text-[0.95rem] font-medium text-[#F5F5F5]">{project.title}</p>
            {project.liveLink && (
              <p className="mt-1 font-mono text-[0.72rem] text-[#71717A] break-all">
                {project.liveLink.replace(/^https?:\/\//, '')}
              </p>
            )}
          </div>
        )}

        {!project.liveLink && (
          <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-lg bg-[#141414] border border-white/[0.07] text-[0.78rem] text-[#A1A1AA]">
            <AlertCircle size={15} className="text-[#D71920] shrink-0 mt-0.5" />
            <span>
              No live embedded URL is currently published for this project (Deployment status:{' '}
              <span className="text-[#F5F5F5] font-medium">{project.deployment}</span>
              ). Explore the repository or review the technical architecture here.
            </span>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          {project.liveLink ? (
            <a href={project.liveLink} className="btn-pill-primary">
              <ExternalLink size={15} />
              Open Project
            </a>
          ) : (
            project.githubLink && (
              <a href={project.githubLink} className="btn-pill-primary">
                <FaGithub size={15} />
                Open Repository
              </a>
            )
          )}
          {project.liveLink && project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-ghost"
            >
              <FaGithub size={15} />
              GitHub Repo
            </a>
          )}
        </div>
      </div>

      {/* Right: Complete Existing Project Data */}
      <div className="lg:col-span-6 space-y-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#D71920] mb-2">
            <span>{project.category}</span>
            <span className="text-white/20">·</span>
            <span className="text-[#A1A1AA]">{project.deployment}</span>
          </div>
          <h4 className="text-[1.45rem] sm:text-[1.75rem] font-semibold tracking-[-0.025em] text-[#F5F5F5] leading-tight">
            {project.title}
          </h4>
          <p className="mt-1 text-[0.86rem] text-[#71717A]">{project.tagline}</p>
          <p className="mt-4 text-[0.94rem] text-[#D4D4D8] leading-relaxed">
            {project.description}
          </p>
        </div>

        {project.features?.length > 0 && (
          <div className="pt-4 border-t border-white/[0.08]">
            <h5 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#71717A] mb-3 flex items-center gap-2">
              <CheckCircle2 size={13} className="text-[#D71920]" />
              Key Features
            </h5>
            <ul className="space-y-2">
              {project.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[0.85rem] text-[#A1A1AA]">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D71920] shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.backendLogic && (
          <div className="pt-4 border-t border-white/[0.08]">
            <h5 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#71717A] mb-2 flex items-center gap-2">
              <Server size={13} className="text-[#D71920]" />
              Backend Architecture
            </h5>
            <p className="text-[0.85rem] text-[#A1A1AA] leading-relaxed">
              {project.backendLogic}
            </p>
          </div>
        )}

        {project.challenges && (
          <div className="pt-4 border-t border-white/[0.08]">
            <h5 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#71717A] mb-2 flex items-center gap-2">
              <Wrench size={13} className="text-[#D71920]" />
              Engineering Challenge
            </h5>
            <p className="text-[0.85rem] text-[#A1A1AA] leading-relaxed">
              {project.challenges}
            </p>
          </div>
        )}

        {project.techStack?.length > 0 && (
          <div className="pt-4 border-t border-white/[0.08]">
            <h5 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#71717A] mb-3">
              Technology Stack
            </h5>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="font-mono text-[0.7rem] px-2.5 py-1 bg-[#141414] border border-white/[0.08] text-[#D4D4D8] rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);

const ProjectPreviewModal = ({ projects, activeIndex, onClose, onNavigate }) => {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < projects.length;
  const project = isOpen ? projects[activeIndex] : null;

  const modalShellRef = useRef(null);
  const [isBrowserFullscreen, setIsBrowserFullscreen] = useState(false);
  const [isCssFullscreen, setIsCssFullscreen] = useState(false);
  const [direction, setDirection] = useState(1);
  const [reloadToken, setReloadToken] = useState(0);
  const [modeOverrides, setModeOverrides] = useState({});

  const isExpanded = isBrowserFullscreen || isCssFullscreen;

  const viewMode = project
    ? modeOverrides[project.id] || (project.liveLink ? 'preview' : 'details')
    : 'details';

  const setProjectMode = (mode) => {
    if (!project) return;
    setModeOverrides((prev) => ({ ...prev, [project.id]: mode }));
  };

  // Sync React state strictly with the browser Fullscreen API
  useEffect(() => {
    const handleFullscreenChange = () => {
      const fsEl = getFullscreenElement();
      const active = Boolean(fsEl && modalShellRef.current && fsEl === modalShellRef.current);
      setIsBrowserFullscreen(active);
      // Exiting browser fullscreen always returns the user to the normal modal state
      if (!active) {
        setIsCssFullscreen(false);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handleToggleFullscreen = useCallback(
    async (e) => {
      if (e) e.stopPropagation();

      if (isBrowserFullscreen || getFullscreenElement()) {
        await exitBrowserFullscreen();
        setIsCssFullscreen(false);
        return;
      }

      if (isCssFullscreen) {
        setIsCssFullscreen(false);
        return;
      }

      // Try real browser Fullscreen API on the modal shell so controls stay visible inside fullscreen.
      // Fall back to viewport-filling CSS fullscreen if the browser denies or doesn't support it.
      const entered = await requestElementFullscreen(modalShellRef.current);
      if (!entered) {
        setIsCssFullscreen(true);
      }
    },
    [isBrowserFullscreen, isCssFullscreen]
  );

  const handleClose = useCallback(
    async (e) => {
      if (e) e.stopPropagation();
      if (getFullscreenElement()) {
        await exitBrowserFullscreen();
      }
      setIsBrowserFullscreen(false);
      setIsCssFullscreen(false);
      setModeOverrides({});
      setReloadToken(0);
      onClose();
    },
    [onClose]
  );

  const handlePrev = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (!isOpen) return;
      setDirection(-1);
      setReloadToken(0);
      onNavigate((activeIndex - 1 + projects.length) % projects.length);
    },
    [isOpen, activeIndex, projects.length, onNavigate]
  );

  const handleNext = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (!isOpen) return;
      setDirection(1);
      setReloadToken(0);
      onNavigate((activeIndex + 1) % projects.length);
    },
    [isOpen, activeIndex, projects.length, onNavigate]
  );

  const handleResetToHome = useCallback((e) => {
    if (e) e.stopPropagation();
    setReloadToken((n) => n + 1);
  }, []);

  // Body scroll lock while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Ensure fullscreen exits cleanly if modal unmounts while expanded
  useEffect(() => {
    return () => {
      if (getFullscreenElement()) {
        exitBrowserFullscreen();
      }
    };
  }, []);

  // Keyboard navigation: Escape exits CSS fullscreen first, or closes modal when not in fullscreen.
  // (Browser fullscreen Escape is natively handled by the browser and synced via fullscreenchange.)
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (getFullscreenElement()) {
          // Let browser exit fullscreen and fullscreenchange return to normal modal
          return;
        }
        if (isCssFullscreen) {
          e.preventDefault();
          setIsCssFullscreen(false);
        } else {
          handleClose();
        }
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isCssFullscreen, handleClose, handlePrev, handleNext]);

  const slideVariants = {
    enter: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 28 : -28,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -28 : 28,
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className={`fixed inset-0 z-[200] bg-black/88 backdrop-blur-md flex items-center justify-center ${
            isExpanded ? 'p-0' : 'p-2 sm:p-4 md:p-6'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={`Project preview: ${project.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose(e);
          }}
        >
          {/* Avoid Framer Motion `layout` on this container to prevent iframe hit-test/fullscreen glitches */}
          <motion.div
            ref={modalShellRef}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className={`relative flex flex-col bg-[#0D0D0D] border border-white/10 shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden ${
              isExpanded
                ? 'w-screen h-[100dvh] max-w-none max-h-none rounded-none border-0'
                : 'w-full max-w-[1320px] h-[92dvh] sm:h-[88dvh] rounded-xl'
            }`}
          >
            {/* Top Toolbar */}
            <div className="shrink-0 flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-5 py-3 bg-[#111111] border-b border-white/[0.08]">
              {/* Left: Project Position & Name */}
              <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                <span className="shrink-0 font-mono text-[0.7rem] sm:text-[0.74rem] tracking-[0.12em] text-[#D71920] bg-[#D71920]/10 border border-[#D71920]/25 px-2 py-0.5 rounded">
                  {formatIndex(activeIndex)} / {formatIndex(projects.length - 1)}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[0.86rem] sm:text-[0.96rem] font-semibold text-[#F5F5F5] truncate leading-tight">
                    {project.title}
                  </h3>
                  <p className="hidden sm:block text-[0.7rem] font-mono text-[#71717A] truncate">
                    {project.liveLink
                      ? project.liveLink.replace(/^https?:\/\//, '')
                      : `${project.category} · ${project.deployment}`}
                  </p>
                </div>
              </div>

              {/* Right: Mode Toggle, Reset Home, Desktop Prev/Next, Fullscreen, Close */}
              <div className="shrink-0 flex items-center gap-1.5 sm:gap-2">
                {project.liveLink && (
                  <div className="hidden md:flex items-center bg-[#090909] border border-white/[0.08] rounded-full p-0.5 mr-1">
                    <button
                      type="button"
                      onClick={() => setProjectMode('preview')}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.72rem] font-medium transition-colors cursor-pointer ${
                        viewMode === 'preview'
                          ? 'bg-[#D71920] text-white'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                      }`}
                    >
                      <Globe size={12} />
                      Live Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setProjectMode('details')}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.72rem] font-medium transition-colors cursor-pointer ${
                        viewMode === 'details'
                          ? 'bg-[#D71920] text-white'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                      }`}
                    >
                      <FileCode2 size={12} />
                      Details
                    </button>
                  </div>
                )}

                {/* Reload project homepage button */}
                {project.liveLink && viewMode === 'preview' && (
                  <button
                    type="button"
                    onClick={handleResetToHome}
                    aria-label="Reload project homepage"
                    title="Reload project homepage"
                    className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#D71920] transition-colors cursor-pointer"
                  >
                    <RotateCcw size={14} />
                  </button>
                )}

                <div className="hidden sm:flex items-center gap-1 mr-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    title="Previous project (←)"
                    className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#D71920] transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    title="Next project (→)"
                    className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#D71920] transition-colors cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

                {/* Full Screen Toggle */}
                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  aria-label={isExpanded ? 'Exit full screen' : 'Enter full screen'}
                  title={isExpanded ? 'Exit Full Screen' : 'Full Screen'}
                  className="inline-flex items-center gap-1.5 h-8 px-2.5 sm:px-3.5 rounded-full border border-white/15 text-[0.72rem] font-medium text-[#F5F5F5] hover:border-[#D71920] hover:bg-[#D71920]/10 transition-colors cursor-pointer"
                >
                  {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                  <span className="hidden sm:inline">
                    {isExpanded ? 'Exit Full Screen' : 'Full Screen'}
                  </span>
                </button>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close project preview"
                  title="Close (Esc)"
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#F5F5F5] hover:border-[#D71920] hover:bg-[#D71920] transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Mobile View Toggle (when liveLink exists) */}
            {project.liveLink && (
              <div className="md:hidden shrink-0 flex items-center justify-between gap-2 px-3 py-2 bg-[#0E0E0E] border-b border-white/[0.06]">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setProjectMode('preview')}
                    className={`px-3 py-1 rounded-full text-[0.72rem] font-medium cursor-pointer ${
                      viewMode === 'preview'
                        ? 'bg-[#D71920] text-white'
                        : 'text-[#A1A1AA] border border-white/10'
                    }`}
                  >
                    Live Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setProjectMode('details')}
                    className={`px-3 py-1 rounded-full text-[0.72rem] font-medium cursor-pointer ${
                      viewMode === 'details'
                        ? 'bg-[#D71920] text-white'
                        : 'text-[#A1A1AA] border border-white/10'
                    }`}
                  >
                    Details
                  </button>
                </div>
                <a
                  href={project.liveLink}
                  className="inline-flex items-center gap-1 text-[0.72rem] font-medium text-[#D71920] hover:underline"
                >
                  Open Project
                  <ExternalLink size={12} />
                </a>
              </div>
            )}

            {/* Main Viewport Area */}
            <div className="relative flex-1 min-h-0 overflow-hidden bg-[#090909]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`${project.id}-${viewMode}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full flex flex-col"
                >
                  {project.liveLink && viewMode === 'preview' ? (
                    <IframePreview
                      key={`${project.id}-${reloadToken}`}
                      project={project}
                      onSwitchToDetails={() => setProjectMode('details')}
                    />
                  ) : (
                    <ProjectDetailsView project={project} />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Floating Side Arrows on Desktop Details View */}
              {!(project.liveLink && viewMode === 'preview') && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#111111]/90 border border-white/15 items-center justify-center text-[#F5F5F5] hover:border-[#D71920] hover:bg-[#D71920] transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#111111]/90 border border-white/15 items-center justify-center text-[#F5F5F5] hover:border-[#D71920] hover:bg-[#D71920] transition-colors cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Navigation Bar */}
            <div className="shrink-0 flex items-center justify-between gap-2 px-3 sm:px-5 py-2.5 bg-[#111111] border-t border-white/[0.08]">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-full border border-white/12 text-[0.76rem] font-medium text-[#F5F5F5] hover:border-[#D71920] transition-colors cursor-pointer"
              >
                <ChevronLeft size={15} />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-2">
                {projects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDirection(idx > activeIndex ? 1 : -1);
                      setReloadToken(0);
                      onNavigate(idx);
                    }}
                    aria-label={`View ${p.title}`}
                    title={p.title}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex ? 'w-7 bg-[#D71920]' : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-full border border-white/12 text-[0.76rem] font-medium text-[#F5F5F5] hover:border-[#D71920] transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectPreviewModal;
