/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Heart, Sparkles, Star, ChevronDown, Music, Mail, Footprints } from 'lucide-react';
import WordPuzzle from './components/WordPuzzle';
import MouseTrails from './components/MouseTrails';
import AudioPlayer from './components/AudioPlayer';
import LoveCounter from './components/LoveCounter';
import SecretLetters from './components/SecretLetters';
import PromisesGrid from './components/PromisesGrid';
import CatInteractions from './components/CatInteractions';

export default function App() {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return (
      <div id="unlocked-gate-screen">
        <WordPuzzle onSuccess={() => setUnlocked(true)} />
      </div>
    );
  }

  return (
    <div
      id="romantic-universe"
      className="min-h-screen relative bg-gradient-to-b from-[#0b0510] via-[#12081a] to-[#07030a] text-pink-100 overflow-x-hidden selection:bg-rose-500/30 selection:text-white"
    >
      {/* Interactive mouse trailing background */}
      <MouseTrails />

      {/* Floating ambient sound player */}
      <AudioPlayer autoPlayStarted={unlocked} />

      {/* Hero Welcome banner */}
      <header
        id="romantic-hero"
        className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden border-b border-rose-500/10"
      >
        {/* Floating background glowing stars/hearts */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-rose-500 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-pink-500 rounded-full blur-3xl animate-[pulse_5s_infinite]" />
        </div>

        {/* Floating animated cloud-like cats in the sky */}
        <div className="absolute top-12 left-10 w-24 h-24 opacity-20 hidden md:block animate-bounce">
          <svg viewBox="0 0 100 100" className="w-full h-full text-pink-300">
            <path d="M20,60 Q50,30 80,60 Q85,45 75,35 Q65,45 50,35 Q35,45 25,35 Q15,45 20,60" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute top-20 right-12 w-28 h-28 opacity-20 hidden md:block animate-[pulse_4s_infinite]">
          <svg viewBox="0 0 100 100" className="w-full h-full text-rose-300">
            <path d="M20,60 Q50,30 80,60 Q85,45 75,35 Q65,45 50,35 Q35,45 25,35 Q15,45 20,60" fill="currentColor" />
          </svg>
        </div>

        {/* Central visual cluster */}
        <div className="relative z-20 space-y-6 max-w-3xl animate-[scaleUp_0.8s_ease-out]">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-full text-xs font-semibold font-sans tracking-wide">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-[bounce_1s_infinite]" />
            <span>Welcome to our customized world of love, my Basma</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif text-white tracking-tight leading-none">
            Our Shared Eternal Paradise <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 font-bold text-glow-pink">
              Mohamed & Basma
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-neutral-300 font-sans max-w-xl mx-auto leading-relaxed text-center">
            Welcome, my one and only love, my beautiful queen, and the adoration of my life. I have designed this universe filled with vows, poems, and sweet kittens to express my boundless devotion to your starry eyes, silky hair, and pure soul since our special day, June 22, 2023.
          </p>

          <div className="flex gap-4 justify-center items-center pt-4">
            <a
              href="#love-counter-widget"
              className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-sans text-xs font-semibold shadow-lg shadow-rose-950/40 cursor-pointer transition transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-1.5"
            >
              <Heart className="w-3.5 h-3.5 fill-white" /> Our Love Counter
            </a>
            <a
              href="#sealed-mailbox-container"
              className="px-6 py-3 rounded-full bg-neutral-900 border border-neutral-800 hover:border-pink-500/40 text-neutral-200 hover:text-pink-300 font-sans text-xs font-semibold cursor-pointer transition transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-pink-400" /> Secret Love Letters
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 animate-[bounce_2s_infinite]">
          <span className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase">Scroll down to discover</span>
          <ChevronDown className="w-4 h-4 text-rose-400" />
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="relative z-20 py-16 space-y-24">
        
        {/* Section 1: Relationship count up timeline */}
        <section id="relationship-timeline" className="px-4">
          <LoveCounter />
        </section>

        {/* Section 2: Photo album and love mailbox */}
        <section id="mailbox-and-album" className="px-4 relative">
          <SecretLetters />
        </section>

        {/* Section 3: Bento Grid of Promises, Adorations & English Poetry */}
        <section id="promises-grid-section" className="px-4 bg-radial from-[#12081a] via-transparent to-transparent">
          <PromisesGrid />
        </section>

        {/* Section 4: Kingdom of cats interactions */}
        <section id="cats-kingdom-section" className="px-4">
          <CatInteractions />
        </section>

      </main>

      {/* Beautiful Deep Footer */}
      <footer
        id="love-footer"
        className="border-t border-rose-500/10 bg-neutral-950/80 backdrop-blur-md py-12 px-4 text-center text-neutral-400 font-sans"
      >
        <div className="max-w-md mx-auto space-y-4">
          <div className="flex justify-center items-center gap-1.5 text-rose-500">
            <Heart className="w-4 h-4 fill-rose-500" />
            <span className="text-sm font-semibold tracking-wide text-neutral-200">
              Mohamed Loves Basma Forever
            </span>
            <Heart className="w-4 h-4 fill-rose-500" />
          </div>

          <p className="text-xs leading-relaxed text-neutral-500">
            I promise that my vows will forever beat in my heart, and that you will always remain the only one who holds the key to my soul, mind, and happiness. Every year, every day, and every second, we drown deeper in our beautiful, eternal love.
          </p>

          <div className="flex items-center justify-center gap-4 text-xs font-mono text-neutral-600 pt-2 border-t border-rose-500/5">
            <span>Since: June 22, 2023</span>
            <span>•</span>
            <span>To Eternity and Beyond 🐾💍</span>
          </div>

          <p className="text-[9px] text-neutral-700 uppercase tracking-widest pt-4">
            Designed with absolute adoration and devotion for Basma 💖
          </p>
        </div>
      </footer>
    </div>
  );
}

