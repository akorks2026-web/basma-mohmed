/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Calendar, Clock, Heart, Sparkles } from 'lucide-react';

export default function LoveCounter() {
  const [timeDiff, setTimeDiff] = useState({
    years: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0,
  });

  useEffect(() => {
    const startDate = new Date('2023-06-22T00:00:00');

    const updateCounter = () => {
      const now = new Date();
      const difference = now.getTime() - startDate.getTime();

      if (difference <= 0) return;

      // Calculations
      const totalSeconds = Math.floor(difference / 1000);
      const totalMinutes = Math.floor(totalSeconds / 60);
      const totalHours = Math.floor(totalMinutes / 60);
      const totalDays = Math.floor(totalHours / 24);

      // Years
      const years = Math.floor(totalDays / 365.25);
      
      // Days remaining after years
      const remainingDays = Math.floor(totalDays % 365.25);
      const hours = totalHours % 24;
      const minutes = totalMinutes % 60;
      const seconds = totalSeconds % 60;

      setTimeDiff({
        years,
        days: remainingDays,
        hours,
        minutes,
        seconds,
        totalDays,
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  const counterUnits = [
    { label: 'Years', labelEn: 'Years', value: timeDiff.years, color: 'from-rose-500 to-pink-500' },
    { label: 'Days', labelEn: 'Days', value: timeDiff.days, color: 'from-pink-500 to-purple-500' },
    { label: 'Hours', labelEn: 'Hours', value: timeDiff.hours, color: 'from-purple-500 to-indigo-500' },
    { label: 'Minutes', labelEn: 'Minutes', value: timeDiff.minutes, color: 'from-rose-500 to-amber-500' },
    { label: 'Seconds', labelEn: 'Seconds', value: timeDiff.seconds, color: 'from-amber-500 to-yellow-500' },
  ];

  return (
    <div
      id="love-counter-widget"
      className="w-full max-w-4xl mx-auto bg-white/80 backdrop-blur-md border border-romantic-red/15 p-6 md:p-8 rounded-3xl shadow-[0_20px_50px_rgba(140,28,63,0.04)] relative"
    >
      {/* Absolute cute cat waving at the numbers */}
      <div className="absolute -top-12 right-10 w-20 h-20 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" className="w-full h-full text-romantic-red animate-bounce">
          <circle cx="50" cy="65" r="20" fill="currentColor" opacity="0.08" />
          <path d="M35,45 Q50,25 65,45 Z" fill="currentColor" opacity="0.12" />
          <circle cx="50" cy="55" r="15" fill="currentColor" opacity="0.15" />
          {/* Eyes */}
          <circle cx="45" cy="52" r="2" fill="#000" />
          <circle cx="55" cy="52" r="2" fill="#000" />
          {/* Whiskers */}
          <path d="M35,55 L25,54 M35,58 L23,59" stroke="currentColor" strokeWidth="1.5" />
          <path d="M65,55 L75,54 M65,58 L77,59" stroke="currentColor" strokeWidth="1.5" />
          {/* Waving paw */}
          <path d="M62,65 Q75,55 70,48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" className="animate-[wiggle_1.5s_infinite_alternate]" />
        </svg>
      </div>

      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-romantic-red/5 border border-romantic-red/20 text-romantic-red rounded-full text-xs font-semibold font-sans mb-3">
          <Calendar className="w-3.5 h-3.5" />
          <span>Since our special date: June 22, 2023</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-accent" />
        </div>
        <h2 className="text-2xl md:text-3xl font-serif text-romantic-red font-bold">
          Our Eternal Love Counter 💖
        </h2>
        <p className="text-sm text-neutral-600 font-sans mt-1">
          Every second, minute, and hour with you is a lifetime, my heartbeat Basma
        </p>
      </div>

      {/* Counter Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 md:gap-4 justify-center items-center mb-6">
        {counterUnits.map((unit) => (
          <div
            key={unit.labelEn}
            className="bg-white border border-romantic-red/10 hover:border-romantic-red/30 p-4 rounded-2xl flex flex-col items-center justify-center relative group overflow-hidden transition-all duration-300 hover:shadow-md"
          >
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-radial from-romantic-red/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <span className="text-3xl md:text-4xl font-mono font-bold tracking-tight text-romantic-red">
              {String(unit.value).padStart(2, '0')}
            </span>

            <div className="flex flex-col items-center mt-2">
              <span className="text-[10px] text-romantic-red/80 font-sans font-bold uppercase tracking-wider">
                {unit.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Heartbeat pulse and total days */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 border-t border-romantic-red/10 pt-5 text-center">
        <div className="flex items-center gap-2 text-romantic-red font-bold font-sans text-sm">
          <Heart className="w-5 h-5 text-romantic-red fill-romantic-red/10 animate-ping" />
          <span>Total days you have illuminated my life:</span>
        </div>
        <div className="text-lg font-bold font-mono text-romantic-red">
          {timeDiff.totalDays.toLocaleString()} Days of Mutual Adoration 🐾✨
        </div>
      </div>
    </div>
  );
}
