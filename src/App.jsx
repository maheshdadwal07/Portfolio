import { useState, useEffect } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { motion, useScroll, useSpring } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Architecture from './sections/Architecture';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Github from './sections/Github';
import BeyondCode from './sections/BeyondCode';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import ProjectPreviewModal from './components/ProjectPreviewModal';
import { portfolioData } from './data/portfolioData';

const navSectionIds = ['home', 'about', 'projects', 'beyond-code', 'contact'];

const fitnessPreviewItem = {
  id: 'fitness',
  title: 'Fitness & Transformation',
  tagline: 'Discipline beyond development.',
  category: 'Beyond Code',
  description:
    'Strength training and personal fitness journey focused on consistency, discipline, and long-term self-improvement.',
  deployment: 'Live',
  liveLink: portfolioData.personalInfo.fitnessSite,
};

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [previewState, setPreviewState] = useState({
    items: portfolioData.projects,
    index: null,
  });

  const openProjectPreview = (index) => {
    setPreviewState({ items: portfolioData.projects, index });
  };

  const openFitnessPreview = () => {
    const items = [...portfolioData.projects, fitnessPreviewItem];
    setPreviewState({ items, index: items.length - 1 });
  };

  const closePreview = () => {
    setPreviewState((prev) => ({ ...prev, index: null }));
  };

  const navigatePreview = (nextIndex) => {
    setPreviewState((prev) => ({ ...prev, index: nextIndex }));
  };
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 32,
    restDelta: 0.001,
  });

  // Track active navigation section while scrolling smoothly
  useEffect(() => {
    const updateActive = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';

      // Map intermediate technical sections to their enclosing nav section
      const allSections = [
        { id: 'home', nav: 'home' },
        { id: 'about', nav: 'about' },
        { id: 'projects', nav: 'projects' },
        { id: 'architecture', nav: 'projects' },
        { id: 'skills', nav: 'projects' },
        { id: 'journey', nav: 'projects' },
        { id: 'github', nav: 'projects' },
        { id: 'beyond-code', nav: 'beyond-code' },
        { id: 'contact', nav: 'contact' },
      ];

      // Walk sections in DOM order to determine active nav item
      const orderedDom = Array.from(document.querySelectorAll('main > section[id]'));
      for (const sec of orderedDom) {
        if (sec.offsetTop <= scrollMarker) {
          const match = allSections.find((s) => s.id === sec.id);
          if (match && navSectionIds.includes(match.nav)) {
            current = match.nav;
          }
        }
      }

      // If scrolled to the very bottom, activate Contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    updateActive();
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  return (
    <HelmetProvider>
      <div className="relative w-full min-h-screen bg-[#090909] text-[#F5F5F5] overflow-x-clip">
        <Helmet>
          <title>Mahesh Dadwal · Full Stack Developer</title>
          <meta
            name="description"
            content="Portfolio of Mahesh Dadwal, Full Stack Developer building scalable web applications. Explore my projects and skills."
          />
          <meta name="author" content="Mahesh Dadwal" />
          <meta name="copyright" content="Mahesh Dadwal" />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href="https://maheshdadwal.vercel.app/" />

          {/* Open Graph */}
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://maheshdadwal.vercel.app/" />
          <meta property="og:site_name" content="Mahesh Dadwal" />
          <meta property="og:title" content="Mahesh Dadwal · Full Stack Developer" />
          <meta
            property="og:description"
            content="Portfolio of Mahesh Dadwal, Full Stack Developer building scalable web applications. Explore my projects and skills."
          />
          <meta property="og:image" content="https://maheshdadwal.vercel.app/images/mahesh-portrait.jpg" />
          <meta property="og:image:alt" content="Mahesh Dadwal - Software Developer and Full Stack Developer" />

          {/* Twitter */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:url" content="https://maheshdadwal.vercel.app/" />
          <meta name="twitter:title" content="Mahesh Dadwal · Full Stack Developer" />
          <meta
            name="twitter:description"
            content="Portfolio of Mahesh Dadwal, Full Stack Developer building scalable web applications. Explore my projects and skills."
          />
          <meta name="twitter:image" content="https://maheshdadwal.vercel.app/images/mahesh-portrait.jpg" />

          {/* JSON-LD Structured Data */}
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Person',
                  '@id': 'https://maheshdadwal.vercel.app/#person',
                  name: 'Mahesh Dadwal',
                  url: 'https://maheshdadwal.vercel.app/',
                  jobTitle: 'Full Stack Developer',
                  image: 'https://maheshdadwal.vercel.app/images/mahesh-portrait.jpg',
                  sameAs: [
                    'https://maheshdadwal07.me/',
                    'https://github.com/MaheshDadwal07',
                    'https://www.linkedin.com/in/maheshdadwal07/',
                    'https://www.instagram.com/maheshdadwal07/',
                    'https://www.youtube.com/@MaheshDadwal07',
                  ],
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://maheshdadwal.vercel.app/#website',
                  url: 'https://maheshdadwal.vercel.app/',
                  name: 'Mahesh Dadwal · Full Stack Developer',
                  description:
                    'Portfolio of Mahesh Dadwal, Full Stack Developer building scalable web applications. Explore my projects and skills.',
                  author: { '@id': 'https://maheshdadwal.vercel.app/#person' },
                  publisher: { '@id': 'https://maheshdadwal.vercel.app/#person' },
                  copyrightHolder: { '@id': 'https://maheshdadwal.vercel.app/#person' },
                  copyrightYear: new Date().getFullYear(),
                },
              ],
            })}
          </script>
        </Helmet>

        {/* Minimal Crimson Scroll Progress Line */}
        <motion.div
          style={{ scaleX, transformOrigin: '0%' }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#D71920] z-[150] pointer-events-none"
        />

        {/* Subtle Film Grain Overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        <Navbar activeSection={activeSection} />

        <main className="relative z-10 w-full flex flex-col">
          <Hero activeSection={activeSection} />
          <About />
          <Projects onOpenProject={openProjectPreview} />
          <Architecture />
          <Skills />
          <Experience />
          <Github />
          <BeyondCode onOpenFitness={openFitnessPreview} />
          <Contact />
        </main>

        <Footer onOpenFitness={openFitnessPreview} />

        {/* Shared Interactive Preview Modal for Projects & Fitness */}
        <ProjectPreviewModal
          projects={previewState.items}
          activeIndex={previewState.index}
          onClose={closePreview}
          onNavigate={navigatePreview}
        />
      </div>
    </HelmetProvider>
  );
}

export default App;
