/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Heart, Sparkles, Footprints } from 'lucide-react';

interface CatSticker {
  id: string;
  name: string;
  subtitle: string;
  saying: string;
  emoji: string;
  initialStyle: string;
  svgColor: string;
  soundFreq: number;
}

export default function CatInteractions() {
  const [activeSpeech, setActiveSpeech] = useState<string | null>(null);
  const [pettingCount, setPettingCount] = useState<Record<string, number>>({});

  const cats: CatSticker[] = [
    {
      id: 'mochi',
      name: 'Mochi',
      subtitle: 'Shy Mochi 🌸',
      saying: 'Basma is the cutest cat queen in the entire universe! Meow~ 😻👑',
      emoji: '😻',
      initialStyle: 'border-romantic-red/10 bg-white shadow-sm',
      svgColor: '#ffdce2', // sweet cream soft rose
      soundFreq: 880, // high cute note
    },
    {
      id: 'lulu',
      name: 'Lulu',
      subtitle: 'Naughty Lulu 🐾',
      saying: 'Mohamed is deeply and madly in love with Basma starry eyes and silky hair! Meow meow 💕🐾',
      emoji: '😸',
      initialStyle: 'border-romantic-red/10 bg-white shadow-sm',
      svgColor: '#fffac2', // soft lemon cream
      soundFreq: 987.77, // b5 cute note
    },
    {
      id: 'noodle',
      name: 'Noodle',
      subtitle: 'Lazy Noodle 💤',
      saying: 'I am here to guard Mohamed & Basma eternal love since June 22, 2023... Nyaaaw~ 💤🐾',
      emoji: '😺',
      initialStyle: 'border-romantic-red/10 bg-white shadow-sm',
      svgColor: '#f1e2ff', // cream lavender
      soundFreq: 659.25, // E5 note
    }
  ];

  const playPurr = (freq: number) => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;

      // Synthesize a sweet kitten meow (quick rise and fall)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      // Pitch bend for cat meow effect (frequency sweeps up slightly then falls)
      osc.frequency.exponentialRampToValueAtTime(freq * 1.3, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.9, now + 0.25);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch (e) {}
  };

  const handlePetCat = (cat: CatSticker) => {
    playPurr(cat.soundFreq);
    setActiveSpeech(cat.id);
    setPettingCount((prev) => ({
      ...prev,
      [cat.id]: (prev[cat.id] || 0) + 1,
    }));
  };

  return (
    <div id="cat-haven" className="w-full max-w-5xl mx-auto px-4 py-8 relative">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-romantic-red/5 border border-romantic-red/20 text-romantic-red rounded-full text-xs font-semibold mb-3">
          <Footprints className="w-3.5 h-3.5" />
          <span>Cats Sanctuary • Sweet Felines</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-serif text-romantic-red font-bold">Basma's Favorite Kitten Kingdom 🐱🌸</h3>
        <p className="text-sm text-neutral-600 font-sans mt-1">
          Click on the cats to pet them, hear their sweet meows of love, and discover their secret messages!
        </p>
      </div>

      {/* Grid of Cats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {cats.map((cat) => {
          const isSpeechActive = activeSpeech === cat.id;
          const count = pettingCount[cat.id] || 0;

          return (
            <div
              key={cat.id}
              id={`cat-card-${cat.id}`}
              onClick={() => handlePetCat(cat)}
              className={`border rounded-3xl p-6 transition-all duration-300 relative group cursor-pointer hover:-translate-y-1 hover:shadow-lg ${cat.initialStyle} ${
                isSpeechActive ? 'ring-2 ring-romantic-red bg-white scale-[1.02] shadow-md shadow-romantic-red/5' : 'hover:border-romantic-red/40 bg-white/80 border-romantic-red/10'
              }`}
            >
              {/* Pet counter badge */}
              {count > 0 && (
                <span className="absolute top-4 left-4 bg-romantic-red text-white text-[10px] font-mono px-2.5 py-0.5 rounded-full animate-bounce font-semibold">
                  ✨ Pet {count} times
                </span>
              )}

              {/* Speech bubble */}
              {isSpeechActive && (
                <div
                  id={`speech-bubble-${cat.id}`}
                  className="absolute -top-16 left-1/2 -translate-x-1/2 w-[90%] bg-white text-neutral-900 text-xs font-sans font-medium px-3.5 py-2.5 rounded-2xl shadow-xl border border-romantic-red/20 text-center animate-[scaleUp_0.3s_ease-out] z-30"
                >
                  <p className="leading-relaxed text-center">{cat.saying}</p>
                  <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-romantic-red/20 rotate-45" />
                </div>
              )}

              {/* Interactive SVG Cat Drawing */}
              <div className="w-32 h-32 mx-auto mb-4 relative flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full transform transition-transform group-hover:scale-105">
                  {/* Ears */}
                  <polygon points="25,25 40,40 20,45" fill={cat.svgColor} className="origin-center group-hover:rotate-6 transition-transform" />
                  <polygon points="75,25 60,40 80,45" fill={cat.svgColor} className="origin-center group-hover:-rotate-6 transition-transform" />
                  
                  {/* Inside ears */}
                  <polygon points="27,29 37,40 24,43" fill="#fda4af" />
                  <polygon points="73,29 63,40 76,43" fill="#fda4af" />

                  {/* Cat Head */}
                  <ellipse cx="50" cy="50" rx="30" ry="24" fill={cat.svgColor} />

                  {/* Blush Cheeks */}
                  <circle cx="32" cy="54" r="5" fill="#f43f5e" opacity="0.35" className="animate-pulse" />
                  <circle cx="68" cy="54" r="5" fill="#f43f5e" opacity="0.35" className="animate-pulse" />

                  {/* Big Sparkling Anime Eyes */}
                  <circle cx="38" cy="48" r="5" fill="#1e293b" />
                  <circle cx="36" cy="46" r="1.5" fill="#ffffff" />
                  <circle cx="40" cy="50" r="0.7" fill="#ffffff" />

                  <circle cx="62" cy="48" r="5" fill="#1e293b" />
                  <circle cx="60" cy="46" r="1.5" fill="#ffffff" />
                  <circle cx="64" cy="50" r="0.7" fill="#ffffff" />

                  {/* Little Nose & Mouth */}
                  <polygon points="50,54 48,52 52,52" fill="#fda4af" />
                  <path d="M47,56 C48,58 50,58 50,56 C50,58 52,58 53,56" stroke="#475569" strokeWidth="1.5" fill="none" />

                  {/* Whiskers */}
                  <line x1="20" y1="52" x2="5" y2="50" stroke="#475569" strokeWidth="1.5" />
                  <line x1="20" y1="56" x2="3" y2="57" stroke="#475569" strokeWidth="1.5" />
                  <line x1="80" y1="52" x2="95" y2="50" stroke="#475569" strokeWidth="1.5" />
                  <line x1="80" y1="56" x2="97" y2="57" stroke="#475569" strokeWidth="1.5" />

                  {/* Love Heart Sparkle when active */}
                  {isSpeechActive && (
                    <path
                      d="M50,15 C50,15 47,10 44,12 C41,14 43,20 50,24 C57,20 59,14 56,12 C53,10 50,15 50,15"
                      fill="#8c1c3f"
                      className="animate-bounce"
                    />
                  )}
                </svg>

                {/* Sparkling gold star behind */}
                <Sparkles className="w-5 h-5 text-gold-accent absolute bottom-2 right-4 animate-spin" />
              </div>

              {/* Name & Mood */}
              <div className="text-center">
                <h4 className="text-sm font-bold text-romantic-red font-sans">{cat.subtitle}</h4>
                <p className="text-[10px] text-neutral-500 font-mono mt-1">
                  Mood: {isSpeechActive ? 'Overjoyed 💖' : 'Waiting for pets 🥰'}
                </p>
              </div>

              {/* Paw icons at bottom of card */}
              <div className="flex gap-1 justify-center mt-3 text-neutral-400 group-hover:text-romantic-red/50 transition-colors">
                <span className="text-xs">🐾</span>
                <span className="text-xs">🐾</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active speech close helper */}
      {activeSpeech && (
        <div className="text-center mt-6">
          <button
            id="btn-close-speeches"
            onClick={() => setActiveSpeech(null)}
            className="text-[10px] font-bold text-romantic-red bg-romantic-red/5 border border-romantic-red/20 px-4 py-2 rounded-full hover:bg-romantic-red/10 transition cursor-pointer"
          >
            Close Cat Whispers 🐾
          </button>
        </div>
      )}
    </div>
  );
}
