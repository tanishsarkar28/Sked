import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';

export const WidgetPreview: React.FC = () => {
  const [widgetDay, setWidgetDay] = useState<string>('THU');

  const widgetDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const widgetClasses: Record<string, { code: string; time: string; room: string; type: string; status: 'LIVE' | 'NEXT' | 'DONE' | 'UPCOMING' }[]> = {
    MON: [
      { code: 'CSE408', time: '10:20-11:10', room: '34-101', type: 'LEC', status: 'DONE' },
      { code: 'INT252', time: '11:10-12:00', room: '33-507Y', type: 'PRAC', status: 'LIVE' },
      { code: 'PEA306', time: '14:40-15:30', room: '34-101', type: 'LEC', status: 'NEXT' },
    ],
    TUE: [
      { code: 'MKT311', time: '09:30-10:20', room: '37-905', type: 'PRAC', status: 'DONE' },
      { code: 'INT252', time: '12:50-13:40', room: '33-507Y', type: 'PRAC', status: 'LIVE' },
      { code: 'CSE408', time: '15:30-16:20', room: '34-101', type: 'LEC', status: 'NEXT' },
    ],
    WED: [
      { code: 'INT252', time: '10:20-11:10', room: '33-507Y', type: 'PRAC', status: 'DONE' },
      { code: 'INT252', time: '11:10-12:00', room: '33-507Y', type: 'PRAC', status: 'DONE' },
      { code: 'PEA306', time: '13:40-14:30', room: '34-101', type: 'LEC', status: 'LIVE' },
      { code: 'MKT311', time: '14:40-15:30', room: '37-905', type: 'PRAC', status: 'NEXT' },
    ],
    THU: [
      { code: 'INT252', time: '10:20-11:10', room: '33-507Y', type: 'PRAC', status: 'DONE' },
      { code: 'INT252', time: '11:10-12:00', room: '33-507Y', type: 'PRAC', status: 'DONE' },
      { code: 'MKT311', time: '12:50-13:40', room: '37-905', type: 'PRAC', status: 'LIVE' },
      { code: 'CSE408', time: '13:40-14:30', room: '34-101', type: 'LEC', status: 'NEXT' },
      { code: 'PEA306', time: '16:10-17:00', room: '34-101', type: 'LEC', status: 'UPCOMING' },
    ],
    FRI: [
      { code: 'CSE408', time: '09:30-10:20', room: '34-101', type: 'LEC', status: 'DONE' },
      { code: 'INT252', time: '10:20-11:10', room: '33-507Y', type: 'PRAC', status: 'DONE' },
      { code: 'INT252', time: '11:10-12:00', room: '33-507Y', type: 'PRAC', status: 'LIVE' },
      { code: 'MKT311', time: '12:50-13:40', room: '37-905', type: 'PRAC', status: 'NEXT' },
      { code: 'PEA306', time: '14:40-15:30', room: '34-101', type: 'LEC', status: 'UPCOMING' },
    ],
    SAT: [
      { code: 'PEA306', time: '09:30-10:20', room: '34-101', type: 'LEC', status: 'DONE' },
      { code: 'MKT311', time: '11:10-12:00', room: '37-905', type: 'PRAC', status: 'LIVE' },
    ],
    SUN: [],
  };

  const statusColor = (s: string) => {
    switch (s) {
      case 'LIVE': return { dot: 'bg-emerald-500', text: 'text-emerald-400' };
      case 'NEXT': return { dot: 'bg-[#FF6B1A]', text: 'text-[#FF6B1A]' };
      case 'DONE': return { dot: 'bg-[#3A3A3A]', text: 'text-[#7A7774]' };
      default: return { dot: 'bg-[#FF6B1A]', text: 'text-[#FF6B1A]' };
    }
  };

  const statusLabel = (s: string) => {
    switch (s) {
      case 'LIVE': return 'NOW.';
      case 'NEXT': return 'NEXT';
      case 'DONE': return 'OVER';
      default: return '';
    }
  };

  const classes = widgetClasses[widgetDay] || [];

  return (
    <section id="widget" className="py-24 px-6 max-w-7xl mx-auto border-t border-[#252525]">
      <div className="text-center mb-16 space-y-4">
        <Badge variant="secondary" className="bg-white/[0.06] text-[#FF6B1A] border border-white/15 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] font-mono text-xs py-1 px-3.5 rounded-full">
          HOME SCREEN GLANCE WIDGET
        </Badge>
        <h2 className="text-4xl sm:text-5xl font-bold font-['Barlow_Condensed'] text-[#E8E6E3] tracking-wide">
          YOUR SCHEDULE, AT A GLANCE<span className="text-[#FF6B1A]">.</span>
        </h2>
        <p className="text-[#7A7774] text-lg max-w-2xl mx-auto">
          A resizable Jetpack Glance widget that sits on your home screen. See today's classes, live departures, and room numbers — without ever opening the app.
        </p>
      </div>

      <div className="flex justify-center">
        {/* Widget Frame — simulates home screen placement */}
        <div className="w-full max-w-[520px]">
          {/* Fake wallpaper background with blur */}
          <div className="relative rounded-3xl bg-gradient-to-br from-[#1a1520] via-[#0d1117] to-[#0a1628] p-6 border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
            {/* Subtle wallpaper glow effects */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-purple-900/20 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 right-0 w-56 h-56 bg-blue-900/15 rounded-full blur-[100px]" />

            {/* Widget container */}
            <div className="relative bg-black/65 backdrop-blur-2xl rounded-2xl border border-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_16px_40px_rgba(0,0,0,0.6)] overflow-hidden">
              {/* Widget Header */}
              <div className="flex items-center justify-between px-4 pt-4 pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-[#FF6B1A]/15 border border-[#FF6B1A]/30 flex items-center justify-center">
                    <span className="text-[8px] font-bold text-[#FF6B1A] font-['Barlow_Condensed']">S</span>
                  </div>
                  <span className="font-['Barlow_Condensed'] font-bold text-sm text-[#FF6B1A] tracking-wider">
                    SKED.
                  </span>
                </div>
                <span className="text-[9px] font-mono text-[#7A7774]">
                  {widgetDay === 'SUN' ? 'SUNDAY' : `${widgetDay} • ${classes.length} CLASSES`}
                </span>
              </div>

              {/* Day Tabs */}
              <div className="flex gap-1 px-3 pb-3">
                {widgetDays.map((d) => (
                  <button
                    key={d}
                    onClick={() => setWidgetDay(d)}
                    className={`flex-1 py-1.5 rounded-lg text-center transition-all duration-200 text-[10px] font-['Barlow_Condensed'] font-bold tracking-wide ${
                      widgetDay === d
                        ? 'bg-gradient-to-b from-[#FF6B1A] to-[#FF8533] text-[#0A0A0A] shadow-md shadow-[#FF6B1A]/30'
                        : 'text-[#7A7774] hover:text-[#E8E6E3] hover:bg-white/[0.04]'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>

              {/* Class Rows */}
              <div className="px-3 pb-3 space-y-1.5">
                {widgetDay === 'SUN' ? (
                  <div className="flex flex-col items-center justify-center py-8 space-y-3">
                    <img
                      src="/assets/sunday_bitmoji.png"
                      alt="Sunday Relaxation"
                      className="w-20 h-20 object-contain filter drop-shadow-lg"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="text-center">
                      <p className="font-['Barlow_Condensed'] font-bold text-base text-[#E8E6E3]">
                        Enjoy your Sunday<span className="text-[#FF6B1A]">.</span>
                      </p>
                      <p className="text-[9px] font-mono text-[#7A7774]">No classes • Relax & recharge</p>
                    </div>
                  </div>
                ) : classes.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="font-mono text-xs text-[#7A7774]">No classes scheduled</p>
                  </div>
                ) : (
                  classes.map((c, i) => {
                    const sc = statusColor(c.status);
                    return (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 bg-white/[0.03] backdrop-blur-md rounded-xl px-3 py-2 border border-white/10 hover:border-[#FF6B1A]/30 transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]"
                      >
                        {/* Status dot */}
                        <div className={`w-2 h-2 rounded-full ${sc.dot} flex-shrink-0`} />

                        {/* Course info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-['Barlow_Condensed'] font-bold text-xs text-[#E8E6E3] tracking-wide">
                              {c.code}
                            </span>
                            <span className="text-[7px] font-mono text-[#7A7774] border border-[#252525] px-1 rounded">
                              {c.type}
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-[#7A7774]">
                            {c.time} • {c.room}
                          </span>
                        </div>

                        {/* Status label */}
                        <span className={`text-[9px] font-mono font-bold ${sc.text} flex-shrink-0`}>
                          {statusLabel(c.status)}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Home screen hint labels */}
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="w-10 h-10 rounded-2xl bg-[#252525]/50 border border-[#333]/30" />
              <div className="w-10 h-10 rounded-2xl bg-[#252525]/50 border border-[#333]/30" />
              <div className="w-10 h-10 rounded-2xl bg-[#252525]/50 border border-[#333]/30" />
              <div className="w-10 h-10 rounded-2xl bg-[#252525]/50 border border-[#333]/30" />
              <div className="w-10 h-10 rounded-2xl bg-[#252525]/50 border border-[#333]/30" />
            </div>
          </div>

          {/* Caption */}
          <p className="text-center text-[11px] font-mono text-[#7A7774] mt-4">
            Resizable from 4×2 to 4×5 • Powered by Jetpack Glance
          </p>
        </div>
      </div>
    </section>
  );
};
