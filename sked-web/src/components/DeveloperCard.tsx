import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Heart } from 'lucide-react';
import { InstagramIcon, LinkedInIcon, GitHubIcon } from './BrandIcons';

export const DeveloperCard: React.FC = () => {
  const socials = [
    {
      name: 'Instagram',
      handle: '@tanishsarkar28',
      url: 'https://www.instagram.com/tanishsarkar28/',
      icon: InstagramIcon,
      color: '#E1306C',
    },
    {
      name: 'LinkedIn',
      handle: 'in/tanish-sarkar28',
      url: 'https://www.linkedin.com/in/tanish-sarkar28/',
      icon: LinkedInIcon,
      color: '#0A66C2',
    },
    {
      name: 'GitHub',
      handle: '@tanishsarkar28',
      url: 'https://github.com/tanishsarkar28',
      icon: GitHubIcon,
      color: '#FF6B1A',
    },
  ];

  return (
    <section id="developer" className="py-24 px-6 max-w-4xl mx-auto border-t border-[#E4E4E7] dark:border-[#252525] transition-colors duration-300">
      <div className="text-center mb-12 space-y-3">
        <Badge variant="secondary" className="bg-black/[0.04] dark:bg-white/[0.06] text-[#FF6B1A] border border-black/10 dark:border-white/15 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] font-mono text-xs py-1 px-3.5 rounded-full">
          CREATOR & MAINTAINER
        </Badge>
        <h2 className="text-4xl font-bold font-['Barlow_Condensed'] text-[#09090B] dark:text-[#E8E6E3] tracking-wide transition-colors duration-300">
          MEET THE DEVELOPER<span className="text-[#FF6B1A]">.</span>
        </h2>
        <p className="text-[#71717A] dark:text-[#7A7774] text-sm max-w-xl mx-auto transition-colors duration-300">
          Crafted with care by an LPU Computer Science student to give peers a clutter-free, lighting-fast timetable experience.
        </p>
      </div>

      <Card className="liquid-glass-card p-8 rounded-3xl shadow-2xl relative overflow-hidden backdrop-blur-2xl">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 text-center sm:text-left">
          {/* Developer Photo */}
          <div className="relative w-20 h-20 rounded-3xl overflow-hidden border-2 border-[#FF6B1A]/50 shadow-[0_8px_28px_rgba(255,107,26,0.35)] shrink-0 bg-white dark:bg-[#0A0A0A] group">
            <img 
              src="/assets/tanish_sarkar.jpg" 
              alt="Tanish Sarkar" 
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <h3 className="text-2xl font-bold font-['Barlow_Condensed'] text-[#09090B] dark:text-[#E8E6E3] tracking-wide transition-colors duration-300">
                TANISH SARKAR
              </h3>
              <span className="text-xs font-mono text-[#FF6B1A] border border-[#FF6B1A]/30 bg-[#FF6B1A]/10 px-2 py-0.5 rounded-full">
                B.TECH CSE • LPU
              </span>
            </div>
            <p className="text-sm text-[#71717A] dark:text-[#7A7774] max-w-md transition-colors duration-300">
              Full-Stack & Mobile Developer specializing in high-performance Android Jetpack Compose, Flutter, and minimalist design systems.
            </p>
          </div>
        </div>

        {/* Social Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {socials.map((s, idx) => (
            <a
              key={idx}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] backdrop-blur-md border border-black/10 dark:border-white/10 hover:border-[#FF6B1A]/40 hover:bg-black/[0.04] dark:hover:bg-white/[0.07] transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] group"
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shadow-inner"
                  style={{ backgroundColor: `${s.color}18`, border: `1px solid ${s.color}35` }}
                >
                  <s.icon className="w-5 h-5" style={{ color: s.color }} />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold font-['Barlow_Condensed'] text-[#09090B] dark:text-[#E8E6E3] group-hover:text-[#FF6B1A] transition-colors">
                    {s.name}
                  </div>
                  <div className="text-xs font-mono text-[#71717A] dark:text-[#7A7774]">
                    {s.handle}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#71717A] dark:text-[#7A7774] group-hover:text-[#09090B] dark:group-hover:text-[#E8E6E3] transition-colors" />
            </a>
          ))}
        </div>

        {/* Footer note inside card */}
        <div className="mt-8 pt-6 border-t border-[#E4E4E7] dark:border-[#252525] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#71717A] dark:text-[#7A7774] transition-colors duration-300">
          <span className="flex items-center gap-1.5">
            Built with <Heart className="w-3.5 h-3.5 text-[#FF6B1A] fill-[#FF6B1A]" /> for Lovely Professional University
          </span>
          <span className="text-[#09090B] dark:text-[#E8E6E3]">
            OPEN SOURCE • ZERO TRACKING
          </span>
        </div>
      </Card>
    </section>
  );
};
