import React from 'react';
import { InstagramIcon, LinkedInIcon, GitHubIcon } from './BrandIcons';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-black/[0.08] dark:border-white/[0.08] bg-[#F8F9FA]/80 dark:bg-[#0A0A0A]/80 backdrop-blur-xl py-12 px-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="font-['Barlow_Condensed'] font-bold text-2xl tracking-wider text-[#FF6B1A]">
            SKED<span className="text-[#09090B] dark:text-[#E8E6E3] transition-colors duration-300">.</span>
          </span>
          <span className="text-xs text-[#71717A] dark:text-[#7A7774] font-mono transition-colors duration-300">
            © 2026 • LPU Timetable & Widget Companion
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://www.instagram.com/tanishsarkar28/"
            target="_blank"
            rel="noreferrer"
            className="text-[#71717A] dark:text-[#7A7774] hover:text-[#E1306C] transition-colors"
            aria-label="Instagram"
          >
            <InstagramIcon size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/tanish-sarkar28/"
            target="_blank"
            rel="noreferrer"
            className="text-[#71717A] dark:text-[#7A7774] hover:text-[#0A66C2] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={20} />
          </a>
          <a
            href="https://github.com/tanishsarkar28"
            target="_blank"
            rel="noreferrer"
            className="text-[#71717A] dark:text-[#7A7774] hover:text-[#09090B] dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <GitHubIcon size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};
