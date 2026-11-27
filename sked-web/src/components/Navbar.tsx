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
        <a href="#" className="flex flex-col group py-1">
          <span className="font-['Barlow_Condensed'] font-bold text-3xl tracking-wider text-[#FF6B1A] leading-none group-hover:opacity-90 transition-opacity">
            SKED<span className="text-[#E8E6E3]">.</span>
          </span>
          <span className="hidden sm:inline-block text-[9px] font-mono text-[#94A3B8] tracking-widest uppercase mt-1">
            LPU CAMPUS SUPER-APP
          </span>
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
