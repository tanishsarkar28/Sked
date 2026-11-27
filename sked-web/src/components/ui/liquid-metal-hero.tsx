"use client";

import { LiquidMetal, liquidMetalPresets } from '@paper-design/shaders-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

interface LiquidMetalHeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: React.ReactNode;
  secondaryCtaLabel?: React.ReactNode;
  onPrimaryCtaClick: () => void;
  onSecondaryCtaClick?: () => void;
  features?: string[];
  trustBadge?: React.ReactNode;
}

export default function LiquidMetalHero({
  badge,
  title,
  subtitle,
  primaryCtaLabel,
  secondaryCtaLabel,
  onPrimaryCtaClick,
  onSecondaryCtaClick,
  features = [],
  trustBadge,
}: LiquidMetalHeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center pt-8 pb-16 sm:py-20 overflow-hidden">
      {/* Background shader */}
      <LiquidMetal
        {...liquidMetalPresets[2]}
        style={{ position: "fixed", inset: 0, zIndex: -10 }}
      />
      {/* Light mode canvas gradient overlay for clean boarding pass aesthetic */}
      <div className="fixed inset-0 z-[-5] bg-gradient-to-b from-[#F8F9FA]/90 via-[#F8F9FA]/95 to-[#F8F9FA] dark:opacity-0 transition-opacity duration-300 pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl my-auto">
        <motion.div 
          className="text-center space-y-6 sm:space-y-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {badge && (
            <motion.div 
              className="flex justify-center"
              variants={itemVariants}
            >
              <Badge 
                variant="secondary" 
                className="bg-black/[0.04] dark:bg-white/[0.06] text-foreground border border-black/10 dark:border-white/15 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_4px_16px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_4px_16px_rgba(0,0,0,0.3)] text-xs sm:text-sm py-1.5 px-4 tracking-wide rounded-full font-mono"
              >
                {badge}
              </Badge>
            </motion.div>
          )}
          
          <motion.div 
            className="space-y-6 sm:space-y-8"
            variants={itemVariants}
          >
            <motion.h1 
              role="heading" 
              aria-level={1}
              className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight leading-[1.08] bg-gradient-to-b from-[#09090B] via-[#18181B] to-[#3F3F46] dark:from-white dark:via-white/95 dark:to-white/70 bg-clip-text text-transparent drop-shadow-[0_4px_32px_rgba(0,0,0,0.06)] dark:drop-shadow-[0_4px_32px_rgba(255,255,255,0.1)]"
              variants={itemVariants}
            >
              {title}
            </motion.h1>
            
            <motion.p 
              className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-neutral-600 dark:text-neutral-300/80 leading-relaxed font-normal"
              variants={itemVariants}
            >
              {subtitle}
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-2"
            variants={buttonVariants}
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Button 
                onClick={onPrimaryCtaClick}
                size="lg"
                className="bg-gradient-to-r from-[#FF6B1A] to-[#FF8533] text-[#0A0A0A] font-semibold tracking-wide hover:from-[#FF7528] hover:to-[#FF8F42] transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_10px_32px_rgba(255,107,26,0.35)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_14px_40px_rgba(255,107,26,0.5)] text-base sm:text-lg px-8 py-6 rounded-2xl border border-white/20"
              >
                {primaryCtaLabel}
              </Button>
            </motion.div>
            
            {secondaryCtaLabel && onSecondaryCtaClick && (
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button 
                  onClick={onSecondaryCtaClick}
                  variant="outline"
                  size="lg"
                  className="bg-black/[0.04] dark:bg-white/[0.04] hover:bg-black/[0.08] dark:hover:bg-white/[0.09] text-[#09090B] dark:text-[#E8E6E3] hover:text-black dark:hover:text-white font-semibold tracking-wide border border-black/10 dark:border-white/15 hover:border-black/20 dark:hover:border-white/30 transition-all duration-300 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_8px_24px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_8px_24px_rgba(0,0,0,0.4)] text-base sm:text-lg px-8 py-6 rounded-2xl"
                >
                  {secondaryCtaLabel}
                </Button>
              </motion.div>
            )}
          </motion.div>

          {trustBadge && (
            <motion.div 
              className="flex justify-center pt-1 sm:pt-2"
              variants={itemVariants}
            >
              {trustBadge}
            </motion.div>
          )}
          
          {features.length > 0 && (
            <motion.div 
              className="pt-8 sm:pt-16"
              variants={itemVariants}
            >
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="liquid-glass-card rounded-2xl p-0 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                  <div className="py-5 px-4 sm:px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/[0.06] dark:divide-white/[0.08] gap-y-3 sm:gap-y-0">
                      {features.map((feature, index) => (
                        <motion.div 
                          key={index}
                          className="flex items-center justify-center text-center gap-2.5 py-2 sm:py-0 px-3 sm:px-4"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ 
                            duration: 0.6, 
                            delay: 0.8 + (index * 0.1)
                          }}
                        >
                          <span className="w-2 h-2 rounded-full bg-[#FF6B1A] shadow-[0_0_8px_#FF6B1A] shrink-0" />
                          <p className="text-neutral-800 dark:text-neutral-200 font-medium text-xs sm:text-sm tracking-normal">
                            {feature}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
