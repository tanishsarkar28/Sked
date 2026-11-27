import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function HeroTrustPill() {
  const [displayCount, setDisplayCount] = useState<string>('180+');

  useEffect(() => {
    let isMounted = true;

    async function fetchTelemetry() {
      try {
        const res = await fetch('/api/telemetry');
        if (!res.ok) return;
        const data = await res.json();
        const total = Number(data.totalInstalls);

        if (total && !isNaN(total)) {
          // Dynamic 10-step bucket math:
          // 180 - 189 -> 180+
          // 190 - 199 -> 190+
          // 200 - 209 -> 200+
          // Baseline minimum of 180+ ensures no cold-start flicker
          const rounded = Math.max(180, Math.floor(total / 10) * 10);
          if (isMounted) {
            setDisplayCount(`${rounded}+`);
          }
        }
      } catch {
        // Fallback gracefully to default baseline '180+'
      }
    }

    fetchTelemetry();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/[0.04] dark:bg-white/[0.04] hover:bg-black/[0.07] dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/10 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_4px_16px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_8px_24px_rgba(0,0,0,0.3)] transition-all duration-300"
    >
      {/* Live Pulsing Emerald Status Indicator */}
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10B981]" />
      </span>

      {/* Overlapping Student Avatars Stack */}
      <div className="flex -space-x-1.5 shrink-0 items-center">
        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#FF6B1A] to-amber-500 border border-white dark:border-[#0A0A0A] flex items-center justify-center shadow-sm">
          <svg className="w-2.5 h-2.5 text-[#0A0A0A]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-500 border border-white dark:border-[#0A0A0A] flex items-center justify-center shadow-sm">
          <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 border border-white dark:border-[#0A0A0A] flex items-center justify-center shadow-sm">
          <svg className="w-2.5 h-2.5 text-[#0A0A0A]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
      </div>

      {/* Social Proof Copy */}
      <span className="text-neutral-700 dark:text-neutral-300 text-xs sm:text-sm font-medium tracking-normal select-none">
        Trusted by{' '}
        <span className="text-[#FF6B1A] font-semibold tracking-wide">
          {displayCount}
        </span>{' '}
        students across LPU campus
      </span>
    </motion.div>
  );
}
