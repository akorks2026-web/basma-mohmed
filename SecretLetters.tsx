/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Mail, Heart, X, Sparkles, BookOpen, Clock } from 'lucide-react';
import { LoveLetter } from '../types';

// Let's import the actual generated images with their timestamps
// @ts-ignore
import catLoveImg from '../assets/images/cute_cat_love_1782854443908.jpg';
// @ts-ignore
import catRosesImg from '../assets/images/cute_cat_roses_1782854456301.jpg';

const LETTERS_DATA: LoveLetter[] = [
  {
    id: 'first-meet',
    title: 'Vow of the First Encounter 🗓️',
    date: 'June 22, 2023',
    arabicContent: 'My beloved and pure Basma, on this blessed day, my life changed forever and light entered my dark soul. From the very first moment my heart beat with your name, I knew I was reborn. Our love is not a passing coincidence, but a beautiful destiny written in the heavens for us to be together. I promise to always preserve this vow, and for you to remain my heartbeat until the end of time.',
    englishContent: 'My sweet Basma, on June 22, 2023, my entire universe changed forever. You entered my life like a warm golden sunrise, chasing away all the darkness. Our love is an eternal pact written in the stars, and I promise to keep this flame burning forever and ever.',
    signature: 'Your Devoted Mohamed 💖',
  },
  {
    id: 'her-eyes-secret',
    title: 'The Secret of Your Eyes & Hair 🌌✨',
    date: 'Infinite Heartbeat',
    arabicContent: 'My soul, when they ask me why I adore you, I smile and remember your eyes. Your eyes are two deep, beautiful oceans where I see the reflection and peace of my soul. And your silky, flowing hair captures my mind with every gentle breeze that plays with it. Your eyes and hair are not just features; they are my home and warm sanctuary where I seek refuge when this world tires me out. I love them, and I love you more than anything in existence.',
    englishContent: 'My love, your sparkling eyes are my starry sky, and your silky gorgeous hair is my absolute comfort. They are not just beauty; they are my home, my peace, and my beautiful escape. I adore them with all my heart.',
    signature: 'Captivated by Your Eyes, Mohamed 🌹',
  },
  {
    id: 'eternal-vow-secret',
    title: 'The Promise of the Soul Pact 🤝',
    date: 'Vow of Eternity',
    arabicContent: 'I promise you, my only love, to be by your side every second, sharing your laughter and wiping your tears. I promise you that we will grow old together hand-in-hand, and that my love for you will remain fresh, pure, and warm just like our first encounter. You are not only my beloved, you are my child, my queen, my best friend, and my cutest little kitten. Our pact is eternal, untouched by time, and only growing deeper and more beautiful with each passing year.',
    englishContent: 'I promise to hold your hand through every path, to celebrate your joys, and shield you from all sorrows. You are my queen, my cute little kitten, and my entire world. Our love is timeless, growing deeper with every passing season.',
    signature: 'Your Lifelong Partner, Mohamed 🐾💍',
  },
];

export default function SecretLetters() {
  const [selectedLetter, setSelectedLetter] = useState<LoveLetter | null>(null);

  const openLetterSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(329.63, now); // E4
      osc.frequency.setValueAtTime(440, now + 0.1); // A4
      osc.frequency.setValueAtTime(523.25, now + 0.2); // C5
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.5);
    } catch (e) {}
  };

  const closeLetterSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(392, now); // G4
      osc.frequency.setValueAtTime(261.63, now + 0.1); // C4
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    } catch (e) {}
  };

  const handleOpenLetter = (letter: LoveLetter) => {
    setSelectedLetter(letter);
    openLetterSound();
  };

  const handleCloseLetter = () => {
    setSelectedLetter(null);
    closeLetterSound();
  };

  return (
    <div id="secret-letters-section" className="w-full max-w-6xl mx-auto px-4 py-8">
      
      {/* PHOTO ALBUM: Cute Polaroid Display of Custom Generated Cats */}
      <div className="mb-16">
        <div className="text-center mb-8">
          <h3 className="text-xl md:text-2xl font-serif text-white font-medium flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400 animate-spin" />
            <span>Our Dreamy Cute Photo Album 🖼️🐾</span>
          </h3>
          <p className="text-sm text-neutral-400 font-sans mt-1">
            I designed these special illustrations of our cute romantic cats to show our lovely bond.
          </p>
        </div>

        {/* Polaroid layout flex */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          
          {/* Polaroid 1 */}
          <div
            id="polaroid-1"
            className="bg-white p-4 pb-8 rounded-xl shadow-2xl border border-neutral-200 transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 w-full max-w-[300px] group cursor-zoom-in"
          >
            <div className="relative overflow-hidden rounded-lg bg-neutral-100 aspect-square">
              <img
                src={catLoveImg}
                alt="Cute Cat Couple holding Glowing Heart"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 right-2 bg-rose-500/95 text-white text-[10px] px-2 py-0.5 rounded-full font-sans">
                Together Forever 💖
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="font-handwritten text-xl text-rose-600 font-bold leading-none">
                Basma & Mohamed
              </p>
              <p className="text-xs text-neutral-600 font-sans mt-2 leading-relaxed">
                "You and I are like warm love cats, never apart and sharing a single heartbeat meow~ 🥰🐾"
              </p>
            </div>
          </div>

          {/* Polaroid 2 */}
          <div
            id="polaroid-2"
            className="bg-white p-4 pb-8 rounded-xl shadow-2xl border border-neutral-200 transform rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 w-full max-w-[300px] group cursor-zoom-in"
          >
            <div className="relative overflow-hidden rounded-lg bg-neutral-100 aspect-square">
              <img
                src={catRosesImg}
                alt="Fluffy kitten playing with roses"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 left-2 bg-pink-500/95 text-white text-[10px] px-2 py-0.5 rounded-full font-sans">
                My Lovely Basma 🌹
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="font-handwritten text-xl text-pink-600 font-bold leading-none">
                My Beautiful Rose
              </p>
              <p className="text-xs text-neutral-600 font-sans mt-2 leading-relaxed">
                "I dedicate all the roses of the universe to your pure heart, my sweetest rose.. your eyes are my light 🌹"
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* SEALED LETTERS TRAY */}
      <div id="sealed-mailbox-container" className="bg-neutral-900/20 backdrop-blur-md border border-rose-500/10 p-6 md:p-10 rounded-3xl relative overflow-hidden">
        <div className="text-center mb-8">
          <span className="text-[10px] bg-rose-500/15 border border-rose-500/30 text-rose-300 px-3 py-1 rounded-full font-mono uppercase tracking-wider">
            Secret Love Sealed Mailbox 💌
          </span>
          <h3 className="text-xl md:text-2xl font-serif text-white mt-3 font-medium">Sealed Love Letters for Basma 📫</h3>
          <p className="text-sm text-neutral-400 font-sans mt-1">
            Click on any closed envelope to open it and read what flows from my heartbeat for us.
          </p>
        </div>

        {/* Letters list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LETTERS_DATA.map((letter, index) => (
            <div
              key={letter.id}
              id={`sealed-envelope-${letter.id}`}
              onClick={() => handleOpenLetter(letter)}
              className="bg-neutral-950/80 border border-rose-500/10 hover:border-rose-500/40 p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(244,63,94,0.15)] select-none"
            >
              <div className="w-14 h-14 rounded-full bg-rose-500/10 flex items-center justify-center mb-4 border border-rose-500/25 group-hover:bg-rose-500/20 group-hover:scale-110 transition-all">
                <Mail className="w-6 h-6 text-rose-400 group-hover:text-rose-300" />
              </div>
              <h4 className="text-sm font-semibold text-rose-100 font-sans">{letter.title}</h4>
              <p className="text-[10px] text-neutral-400 font-mono mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3 text-neutral-500" /> {letter.date}
              </p>
              <div className="text-[11px] text-rose-300 mt-4 underline font-sans opacity-70 group-hover:opacity-100 transition-opacity">
                Open Letter ✉️💖
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LETTER DETAIL MODAL */}
      {selectedLetter && (
        <div
          id="letter-modal-overlay"
          className="fixed inset-0 bg-neutral-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={handleCloseLetter}
        >
          <div
            id="letter-modal-paper"
            className="w-full max-w-2xl bg-gradient-to-b from-[#fcf6e8] to-[#f4ecd8] text-[#422006] rounded-3xl p-6 md:p-10 shadow-2xl relative border-4 border-amber-800/20 max-h-[85vh] overflow-y-auto animate-[scaleUp_0.3s_ease-out] select-text"
            onClick={(e) => e.stopPropagation()} // stop close on container click
          >
            {/* Close button */}
            <button
              id="btn-close-letter"
              onClick={handleCloseLetter}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-amber-800/10 hover:bg-amber-800/20 text-amber-900 flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal headers */}
            <div className="text-center border-b-2 border-dashed border-amber-800/20 pb-4 mb-6">
              <div className="inline-flex items-center gap-1 text-amber-800 mb-1">
                <BookOpen className="w-4 h-4" />
                <span className="text-[11px] font-mono tracking-wider uppercase font-semibold">
                  Eternal Love Letter • Written with Devotion
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-serif font-bold text-amber-950">
                {selectedLetter.title}
              </h3>
              <p className="text-[10px] text-amber-800/80 font-mono mt-1">
                Date: {selectedLetter.date}
              </p>
            </div>

            {/* Letter Contents */}
            <div className="space-y-6">
              {/* Detailed Content */}
              <div className="text-left">
                <p className="text-base md:text-lg font-sans leading-relaxed text-neutral-900 font-medium whitespace-pre-line">
                  {selectedLetter.arabicContent}
                </p>
              </div>

              {/* Separator line */}
              <div className="flex items-center justify-center gap-2 py-2">
                <div className="h-px bg-amber-800/20 flex-1" />
                <Heart className="w-4 h-4 text-rose-600 fill-rose-600 animate-pulse" />
                <div className="h-px bg-amber-800/20 flex-1" />
              </div>

              {/* Poetic Content */}
              <div className="text-left">
                <p className="text-sm md:text-base font-serif italic text-amber-900 leading-relaxed whitespace-pre-line">
                  {selectedLetter.englishContent}
                </p>
              </div>
            </div>

            {/* Signature */}
            <div className="text-left mt-8 border-t-2 border-dashed border-amber-800/20 pt-4">
              <span className="font-handwritten text-2xl md:text-3xl text-rose-700 font-bold">
                {selectedLetter.signature}
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
