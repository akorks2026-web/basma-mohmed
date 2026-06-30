/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Heart, Sparkles, Star, Moon, Wind, ShieldCheck, Flame, BookOpen } from 'lucide-react';

export default function PromisesGrid() {
  const [pinkyPromiseStamped, setPinkyPromiseStamped] = useState(false);
  const [sparkleEyes, setSparkleEyes] = useState(false);
  const [hairBreeze, setHairBreeze] = useState(false);

  // Play another chime for stamping pinky promise
  const playStampSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now); // A4
      osc.frequency.setValueAtTime(554.37, now + 0.1); // C#5
      osc.frequency.setValueAtTime(659.25, now + 0.2); // E5
      osc.frequency.setValueAtTime(880, now + 0.3); // A5
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    } catch (e) {}
  };

  const handlePinkyPromise = () => {
    setPinkyPromiseStamped(true);
    playStampSound();
  };

  return (
    <div id="promises-and-poetry-grid" className="w-full max-w-6xl mx-auto px-4 py-8">
      
      {/* Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-serif text-romantic-red font-bold flex items-center justify-center gap-2">
          <Heart className="w-6 h-6 text-romantic-red fill-romantic-red animate-pulse" />
          <span>Vows of Eternal Love & Devotion</span>
          <Heart className="w-6 h-6 text-romantic-red fill-romantic-red animate-pulse" />
        </h2>
        <p className="text-sm text-neutral-600 font-sans mt-2 max-w-lg mx-auto font-medium">
          I have gathered in this sanctuary all my words of love, sincere vows for the light of my eyes Basma, and poetry overflowing from my heartbeat.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* CARD 1: HER EYES (عيناها الساحرتان) */}
        <div
          id="card-eyes"
          onClick={() => {
            setSparkleEyes(true);
            setTimeout(() => setSparkleEyes(false), 1500);
          }}
          className="relative bg-white border-2 border-white hover:border-romantic-red/30 rounded-3xl p-6 transition-all duration-300 group cursor-pointer overflow-hidden shadow-md shadow-romantic-red/5 select-none"
        >
          {/* Sparkle overlay */}
          {sparkleEyes && (
            <div className="absolute inset-0 bg-romantic-red/5 flex items-center justify-center pointer-events-none">
              <div className="absolute top-1/4 left-1/4 text-gold-accent animate-ping">✨</div>
              <div className="absolute bottom-1/3 right-1/4 text-romantic-red animate-ping">💖</div>
            </div>
          )}

          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-2xl bg-gold-accent/10 flex items-center justify-center border border-gold-accent/20">
              <Star className={`w-5 h-5 text-gold-accent ${sparkleEyes ? 'animate-spin' : 'animate-pulse'}`} />
            </div>
            <span className="text-[10px] text-gold-accent font-bold border border-gold-accent/25 bg-gold-accent/5 px-2.5 py-0.5 rounded-full">
              Her Eyes • Starry Sight
            </span>
          </div>

          <h3 className="text-lg font-serif font-bold text-romantic-red mb-2">Adoring Your Starry Eyes 🌌</h3>
          
          <p className="text-xs md:text-sm text-neutral-700 font-sans leading-relaxed mb-4 text-left">
            Your eyes are like glowing galaxies floating in the sky of my heart, where I drown with utter joy and never seek rescue. A single warm look from you is enough to illuminate all my dark days and turn them into blooming spring.
          </p>

          <p className="text-xs text-neutral-600 font-serif italic border-l-2 border-romantic-red/30 pl-3 leading-relaxed">
            "Your eyes are like deep beautiful oceans where my soul finds perfect peace, sparkling with the purest light of love."
          </p>

          <div className="text-[10px] text-neutral-400 font-sans mt-4 text-center group-hover:text-gold-accent transition-colors font-semibold">
            ✨ Click here to let your eyes sparkle in my heart ✨
          </div>
        </div>

        {/* CARD 2: HER HAIR (شعرها الحريري) */}
        <div
          id="card-hair"
          onClick={() => {
            setHairBreeze(true);
            setTimeout(() => setHairBreeze(false), 1200);
          }}
          className="relative bg-white border-2 border-white hover:border-romantic-red/30 rounded-3xl p-6 transition-all duration-300 group cursor-pointer overflow-hidden shadow-md shadow-romantic-red/5 select-none"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-2xl bg-romantic-red/5 flex items-center justify-center border border-romantic-red/10">
              <Wind className={`w-5 h-5 text-romantic-red ${hairBreeze ? 'animate-bounce' : ''}`} />
            </div>
            <span className="text-[10px] text-romantic-red font-bold border border-romantic-red/20 bg-romantic-red/5 px-2.5 py-0.5 rounded-full">
              Her Hair • Silken River
            </span>
          </div>

          <h3 className="text-lg font-serif font-bold text-romantic-red mb-2">Your Silky Hair 🥀</h3>

          <p className="text-xs md:text-sm text-neutral-700 font-sans leading-relaxed mb-4 text-left">
            I adore the strands of your silky hair that flow so gently and play with the breeze, as if it were a sweet musical symphony composed specifically to touch my soul and capture my mind. I wish I could spend my entire life touching its softness.
          </p>

          <p className="text-xs text-neutral-600 font-serif italic border-l-2 border-romantic-red/20 pl-3 leading-relaxed">
            "Your gorgeous hair flows like a dark river of pure silk, caught in a gentle breeze, wrapping my heart with endless warmth."
          </p>

          <div className="text-[10px] text-neutral-400 font-sans mt-4 text-center group-hover:text-romantic-red transition-colors font-semibold">
            🍃 Click here to blow a loving breeze through your hair 🍃
          </div>
        </div>

        {/* CARD 3: THE VOW OF SAFETY & PROTECTION (وعد الأمان والدفء) */}
        <div
          id="card-vow-safety"
          className="relative bg-white border-2 border-white hover:border-romantic-red/30 rounded-3xl p-6 transition-all duration-300 group shadow-md shadow-romantic-red/5"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-2xl bg-romantic-red/5 flex items-center justify-center border border-romantic-red/10">
              <ShieldCheck className="w-5 h-5 text-romantic-red animate-pulse" />
            </div>
            <span className="text-[10px] text-romantic-red font-bold border border-romantic-red/20 bg-romantic-red/5 px-2.5 py-0.5 rounded-full">
              The Safe Haven • Protection
            </span>
          </div>

          <h3 className="text-lg font-serif font-bold text-romantic-red mb-2">Vow of Protection and Warmth 🛡️</h3>

          <p className="text-xs md:text-sm text-neutral-700 font-sans leading-relaxed mb-4 text-left">
            I promise you, my smile and soul, to be your strong shield and warm safe shelter from the storms of life, and that laughter shall never leave your gorgeous lips as long as my heart beats and my eyes can see.
          </p>

          <p className="text-xs text-neutral-600 font-serif italic border-l-2 border-romantic-red/20 pl-3 leading-relaxed">
            "I promise to shield you from every storm, to be your warmest blanket on cold nights, and to preserve the light of your beautiful smile."
          </p>
        </div>

        {/* CARD 4: ENGLISH LOVE POETRY - Span 2 Columns on Desktop */}
        <div
          id="card-english-poetry"
          className="relative md:col-span-2 bg-white border-2 border-white hover:border-romantic-red/30 rounded-3xl p-6 md:p-8 transition-all duration-300 shadow-md shadow-romantic-red/5 overflow-hidden group"
        >
          {/* Subtle parchment graphic background lines */}
          <div className="absolute inset-0 pointer-events-none opacity-5">
            <div className="w-full h-full border border-dashed border-romantic-red m-2 rounded-2xl" />
          </div>

          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-romantic-red animate-pulse" />
              <span className="font-serif italic text-sm text-romantic-red font-bold">Dedicated to Basma, My Universe</span>
            </div>
            <span className="text-[10px] text-romantic-red font-bold border border-romantic-red/20 bg-romantic-red/5 px-2.5 py-0.5 rounded-full">
              Classical Poetry • Romantic Verse
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* Poetry English */}
            <div id="english-poetry-content" className="space-y-3 font-serif">
              <p className="text-xs text-romantic-red uppercase tracking-widest font-mono font-bold">My Eternal Sun ☀️</p>
              <blockquote className="text-sm md:text-base text-neutral-800 italic leading-relaxed whitespace-pre-line border-l-2 border-romantic-red/30 pl-4">
                {`Your eyes are stars that light my night,
Your hair, a stream of silken grace,
With you, the world is pure and bright,
My soul is saved in your embrace.

I promise you my heart and soul,
To love you more with every beat,
To make your happiness my goal,
And make our journey pure and sweet.`}
              </blockquote>
            </div>

            {/* Translation and emotional note in English */}
            <div id="poetry-arabic-translation" className="space-y-3 text-left border-t sm:border-t-0 sm:border-l border-romantic-red/10 pt-4 sm:pt-0 sm:pl-6">
              <p className="text-xs text-romantic-red font-mono font-bold">Whisper of My Soul 🌹</p>
              <p className="text-xs md:text-sm text-neutral-700 font-sans leading-relaxed">
                "Your sparkling eyes are the guiding stars of my sky, and your touch is the warm sanctuary where my soul finds perfect peace. Every heartbeat I have is dedicated to loving you more deeply. My greatest goal is keeping your heart safe, warm, and endlessly happy."
              </p>
            </div>
          </div>
        </div>

        {/* CARD 5: THE PINKY PROMISE SEAL (ميثاق عهدنا الوردي) */}
        <div
          id="card-vow-seal"
          className="relative bg-white border-2 border-white hover:border-romantic-red/30 rounded-3xl p-6 transition-all duration-300 flex flex-col items-center justify-center text-center shadow-md shadow-romantic-red/5 group select-none min-h-[300px]"
        >
          {pinkyPromiseStamped ? (
            <div id="stamped-promise" className="animate-[scaleUp_0.5s_ease-out] space-y-4">
              <div className="w-20 h-20 rounded-full bg-romantic-red flex items-center justify-center mx-auto shadow-lg shadow-romantic-red/10 relative">
                <Heart className="w-10 h-10 text-white fill-white animate-[pulse_1s_infinite]" />
                <div className="absolute inset-1 rounded-full border-2 border-white/50 border-dashed" />
              </div>

              <div>
                <h4 className="text-lg font-serif font-bold text-romantic-red">Our Sacred Love Pact is Sealed! 🤝💖</h4>
                <p className="text-xs text-neutral-700 font-sans mt-2 leading-relaxed px-2">
                  "You have accepted the vow, my beloved Basma! Mohamed & Basma together forever, bound by an unbreakable connection."
                </p>
              </div>

              <div className="text-[11px] font-mono text-romantic-red bg-romantic-red/5 border border-romantic-red/20 px-4.5 py-1.5 rounded-full inline-block font-bold">
                M 💖 B • June 22, 2023
              </div>
            </div>
          ) : (
            <div id="un-stamped-promise" className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-soft-blush border border-romantic-red/20 flex items-center justify-center group-hover:border-romantic-red/60 transition-colors cursor-pointer" onClick={handlePinkyPromise}>
                <Flame className="w-8 h-8 text-romantic-red group-hover:scale-110 transition-transform animate-pulse" />
              </div>

              <div>
                <h4 className="text-base font-serif font-bold text-romantic-red">Seal Our Sacred Vow 🤝</h4>
                <p className="text-xs text-neutral-500 font-sans mt-1.5 leading-relaxed max-w-[200px]">
                  Click here to seal our promises and stamp your heart with mine forever
                </p>
              </div>

              <button
                id="btn-stamp-promise"
                onClick={handlePinkyPromise}
                className="px-6 py-3 rounded-full bg-romantic-red text-white font-sans text-xs font-bold uppercase tracking-widest cursor-pointer shadow-md hover:bg-neutral-900 transition-all duration-300"
              >
                Pinky Promise Stamp 💖
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
