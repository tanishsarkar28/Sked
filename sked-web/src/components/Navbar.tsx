import React, { useState } from 'react';
import { LiquidNavbar, NimbusIcons, LiquidNavItem } from '@/components/ui/liquid-glass-navbar';

interface NavbarProps {
  onInstallClick?: (platform?: 'android' | 'ios') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onInstallClick }) => {
  const [activeTab, setActiveTab] = useState(0);

  const navItems: LiquidNavItem[] = [
    { label: "Features", href: "#features", icon: NimbusIcons.globe, fx: "spin" },
    { label: "Install Guide", href: "#install", icon: NimbusIcons.drop, fx: "drop" },
    { label: "Widget Preview", href: "#widget", icon: NimbusIcons.home, fx: "glow" },
    { label: "Developer", href: "#developer", icon: NimbusIcons.user, fx: "wave" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/85 backdrop-blur-md border-b border-[#252525]">
      <div className="container mx-auto px-4 sm:px-6 h-20 flex items-center justify-between max-w-7xl">
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#FF6B1A]/30 shadow-[0_0_14px_rgba(255,107,26,0.25)] group-hover:border-[#FF6B1A]/60 group-hover:shadow-[0_0_20px_rgba(255,107,26,0.45)] transition-all duration-300 bg-[#0A0A0A]/60">
            <img
              src="/assets/sked_logo.png"
              alt="SKED Logo"
              className="w-full h-full object-contain p-0.5 group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-['Barlow_Condensed'] font-bold text-2xl tracking-wider text-[#FF6B1A] leading-none">
              SKED<span className="text-[#E8E6E3]">.</span>
            </span>
            <span className="hidden sm:inline-block text-[9px] font-mono text-[#94A3B8] tracking-widest uppercase mt-0.5">
              LPU CAMPUS SUPER-APP
            </span>
          </div>
        </a>

        {/* Liquid Glass Navbar */}
        <div className="flex items-center">
          <LiquidNavbar
            items={navItems}
            active={activeTab}
            onChange={(idx) => setActiveTab(idx)}
            tone="dark"
            sound={false}
          />
        </div>
      </div>
    </header>
  );
};
