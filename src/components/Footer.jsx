import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="p-8 border-t border-[rgba(255,255,255,0.07)] text-center text-[0.78rem] text-text-muted font-mono relative z-10 bg-bg-primary">
      <p>
        Built by <span className="text-accent-secondary">{portfolioData.personalInfo.name}</span>. All rights reserved &copy; {new Date().getFullYear()}.
      </p>
      <p className="mt-2 text-[0.75rem] text-text-muted/60">
        Visit my <a href="https://maheshdadwal07.me/" className="text-accent-primary hover:underline" target="_blank" rel="noopener noreferrer">Main Personal Hub</a>
      </p>
    </footer>
  );
};

export default Footer;
