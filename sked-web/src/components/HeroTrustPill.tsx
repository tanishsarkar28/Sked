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
      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_8px_24px_rgba(0,0,0,0.3)] transition-all duration-300"
    >
      {/* Live Pulsing Emerald Status Indicator */}
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10B981]" />
      </span>

      {/* Overlapping Student Avatars Stack */}
      <div className="flex -space-x-1.5 shrink-0 items-center">
        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#FF6B1A] to-amber-400 border border-[#0A0A0A] flex items-center justify-center text-[9px] font-bold text-[#0A0A0A]">
          T
        </div>
        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 border border-[#0A0A0A] flex items-center justify-center text-[9px] font-bold text-white">
          A
        </div>
        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 border border-[#0A0A0A] flex items-center justify-center text-[9px] font-bold text-[#0A0A0A]">
          R
        </div>
      </div>

      {/* Social Proof Copy */}
      <span className="text-[#E8E6E3]/90 text-xs sm:text-sm font-medium tracking-normal select-none">
        Trusted by{' '}
        <span className="text-[#FF6B1A] font-bold font-['Barlow_Condensed'] text-sm sm:text-base tracking-wide">
          {displayCount}
        </span>{' '}
        students across LPU campus
      </span>
    </motion.div>
  );
}
