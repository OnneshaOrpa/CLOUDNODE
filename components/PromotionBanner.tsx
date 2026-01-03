
import React, { useState, useEffect } from 'react';

const PromotionBanner: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      
      const diff = endOfDay.getTime() - now.getTime();
      
      if (diff <= 0) {
        setIsExpired(true);
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / 1000 / 60) % 60),
        s: Math.floor((diff / 1000) % 60)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (isExpired) {
    return (
      <div className="bg-red-600 text-white py-2 px-4 text-center text-[10px] font-black uppercase tracking-[0.3em] animate-pulse">
        ⚠️ Offer Expired! Prices have been updated to Standard Rates.
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden relative border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-yellow-500 text-slate-900 px-3 py-1 rounded-lg font-black text-[10px] uppercase tracking-tighter animate-bounce">
            HAPPY NEW YEAR 2026
          </div>
          <p className="text-xs md:text-sm font-bold tracking-tight">
            Last chance! <span className="text-yellow-400">60% OFF</span> on all Cloud Nodes. Price hike starts at 12:01 AM!
          </p>
        </div>
        
        <div className="flex items-center gap-4 bg-white/10 px-6 py-2 rounded-2xl backdrop-blur-md border border-white/10">
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-300">Offer Ends In:</span>
          <div className="flex gap-3">
            {[
              { v: timeLeft.h, l: 'H' },
              { v: timeLeft.m, l: 'M' },
              { v: timeLeft.s, l: 'S' }
            ].map((t, i) => (
              <div key={i} className="flex items-baseline gap-1">
                <span className="text-xl font-black tabular-nums">{t.v.toString().padStart(2, '0')}</span>
                <span className="text-[8px] font-bold text-slate-400">{t.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative particles */}
      <div className="absolute top-0 left-10 w-1 h-1 bg-yellow-400 rounded-full animate-ping opacity-50"></div>
      <div className="absolute bottom-0 right-20 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse opacity-50"></div>
    </div>
  );
};

export default PromotionBanner;
