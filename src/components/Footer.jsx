import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="p-8 border-t border-[rgba(255,255,255,0.07)] text-center text-[0.78rem] text-text-muted font-mono relative z-10 bg-bg-primary">
      <p>
        Built by <span className="text-accent-secondary">{portfolioData.personalInfo.name}</span>. All rights reserved &copy; {new Date().getFullYear()}.
      </p>
      <div className="mt-2 flex flex-col gap-1 text-[0.75rem] text-text-muted/60">
        <p>
          Visit my <a href="https://maheshdadwal07.me/" className="text-accent-primary hover:underline" target="_blank" rel="noopener noreferrer">Main Personal Hub</a>
        </p>
        <p>
          Visit my <a href="https://mahesh-dadwal.vercel.app/" className="text-accent-primary hover:underline" target="_blank" rel="noopener noreferrer">Fitness &amp; Transformation</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
