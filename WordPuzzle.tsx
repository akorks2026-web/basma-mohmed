/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Heart, Sparkles, Check, RefreshCw, Eye, Star } from 'lucide-react';

interface WordPuzzleProps {
  onSuccess: () => void;
}

const CORRECT_WORDS = ['Basma', 'love', 'mohamed', 'so', 'much'];
const INITIAL_SCRAMBLED = ['so', 'mohamed', 'much', 'love', 'Basma'];

// Synthesize a beautiful crystal-like romantic chime sound using Web Audio API
function playMagicChime() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;

    // Chime notes: C5, E5, G5, C6, E6
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + index * 0.15);
      
      // Sweet swell and fade
      gain.gain.setValueAtTime(0, now + index * 0.15);
      gain.gain.linearRampToValueAtTime(0.25, now + index * 0.15 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.15 + 0.8);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + index * 0.15);
      osc.stop(now + index * 0.15 + 0.8);
    });

    // Add a soft warm low pad underneath
    const padOsc = ctx.createOscillator();
    const padGain = ctx.createGain();
    padOsc.type = 'sine';
    padOsc.frequency.setValueAtTime(349.23, now); // F4 romantic base
    padGain.gain.setValueAtTime(0, now);
    padGain.gain.linearRampToValueAtTime(0.15, now + 0.2);
    padGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    padOsc.connect(padGain);
    padGain.connect(ctx.destination);
    padOsc.start(now);
    padOsc.stop(now + 1.2);

  } catch (error) {
    console.warn('Web Audio was blocked or is unsupported', error);
  }
}

// Play a soft failure buzz
function playFailBuzz() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now); // A3 low frequency
    osc.frequency.linearRampToValueAtTime(180, now + 0.3);
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {
    // ignore audio block
  }
}

export default function WordPuzzle({ onSuccess }: WordPuzzleProps) {
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>(INITIAL_SCRAMBLED);
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleWordSelect = (word: string) => {
    setStatus('idle');
    setAvailableWords(availableWords.filter((w) => w !== word));
    setSelectedWords([...selectedWords, word]);
  };

  const handleWordDeselect = (word: string) => {
    setStatus('idle');
    setSelectedWords(selectedWords.filter((w) => w !== word));
    setAvailableWords([...availableWords, word]);
  };

  const handleReset = () => {
    setSelectedWords([]);
    setAvailableWords(INITIAL_SCRAMBLED);
    setStatus('idle');
    setErrorMessage('');
  };

  const handleCheck = () => {
    if (selectedWords.length < CORRECT_WORDS.length) {
      setErrorMessage('My beloved Basma, please arrange all words first to complete the sentence! 💖');
      setStatus('error');
      playFailBuzz();
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      // Check case-insensitive
      const isCorrect = selectedWords.every(
        (word, index) => word.toLowerCase() === CORRECT_WORDS[index].toLowerCase()
      );

      if (isCorrect) {
        setStatus('success');
        playMagicChime();
        setIsVerifying(false);
        // Fire success transition after some delay
        setTimeout(() => {
          onSuccess();
        }, 2200);
      } else {
        setStatus('error');
        setErrorMessage('Incorrect order, my love! Try again, the kitten is waiting for you! 🐾😿');
        playFailBuzz();
        setIsVerifying(false);
      }
    }, 800);
  };

  return (
    <div
      id="puzzle-screen"
      className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-soft-blush"
    >
      {/* Editorial Decorative Heart grid in the background */}
      <div className="absolute inset-0 grid grid-cols-10 md:grid-cols-20 opacity-[0.08] pointer-events-none text-romantic-red text-xs select-none p-4 gap-4 justify-items-center content-center">
        {Array.from({ length: 120 }).map((_, i) => (
          <div key={i} className="transition-transform duration-500 hover:scale-150 cursor-default">❤</div>
        ))}
      </div>

      {/* Decorative Cats with refined Editorial palette */}
      <div className="absolute bottom-6 left-6 w-24 h-24 opacity-80 hidden sm:block animate-bounce">
        {/* Cute hand drawn SVG Cat looking upwards */}
        <svg viewBox="0 0 100 100" className="w-full h-full text-romantic-red">
          <ellipse cx="50" cy="65" rx="30" ry="25" fill="currentColor" opacity="0.08" />
          <path d="M30,40 Q40,15 50,40 Z" fill="currentColor" opacity="0.15" />
          <path d="M70,40 Q60,15 50,40 Z" fill="currentColor" opacity="0.15" />
          <circle cx="50" cy="55" r="22" fill="currentColor" opacity="0.12" />
          <circle cx="43" cy="50" r="2.5" fill="currentColor" />
          <circle cx="57" cy="50" r="2.5" fill="currentColor" />
          <path d="M47,56 Q50,59 53,56" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M50,55 L50,65" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
        <span className="absolute -top-6 left-2 bg-white border border-romantic-red/30 text-[10px] text-romantic-red px-2.5 py-1 rounded-full font-sans font-medium shadow-md">
          Sort me, meow~ 🐾
        </span>
      </div>

      <div className="absolute bottom-6 right-6 w-24 h-24 opacity-80 hidden sm:block">
        <svg viewBox="0 0 100 100" className="w-full h-full text-romantic-red animate-[pulse_3s_infinite]">
          <ellipse cx="50" cy="65" rx="30" ry="25" fill="currentColor" opacity="0.08" />
          <circle cx="50" cy="48" r="20" fill="currentColor" opacity="0.12" />
          <path d="M35,32 L45,40 L33,45 Z" fill="currentColor" opacity="0.15" />
          <path d="M65,32 L55,40 L67,45 Z" fill="currentColor" opacity="0.15" />
          <ellipse cx="42" cy="45" rx="2" ry="3" fill="currentColor" />
          <ellipse cx="58" cy="45" rx="2" ry="3" fill="currentColor" />
          <path d="M48,50 C48,52 52,52 52,50" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
        <span className="absolute -top-6 right-2 bg-white border border-romantic-red/30 text-[10px] text-romantic-red px-2.5 py-1 rounded-full font-sans font-medium shadow-md">
          I love you Basma! 😻
        </span>
      </div>

      {/* Main Glass Box styled like a crisp editorial manuscript */}
      <div
        id="puzzle-container"
        className="relative z-20 w-full max-w-xl bg-white/80 backdrop-blur-md border-2 border-white rounded-[32px] p-6 md:p-10 shadow-[0_20px_50px_rgba(140,28,63,0.06)] text-center transition-all duration-500"
      >
        {/* Pulsing Glowing Lock Header */}
        <div className="mx-auto w-14 h-14 rounded-full bg-romantic-red/5 flex items-center justify-center border border-romantic-red/20 mb-6 relative group">
          <Heart
            className={`w-6 h-6 text-romantic-red fill-romantic-red/20 transition-transform ${
              status === 'success' ? 'scale-125 text-romantic-red fill-romantic-red animate-ping' : 'animate-pulse'
            }`}
          />
          <Sparkles className="w-3.5 h-3.5 text-gold-accent absolute top-0 right-0 animate-spin" />
        </div>

        {/* Dynamic Titles */}
        <h1 className="text-3xl md:text-4xl font-serif text-romantic-red tracking-tight leading-relaxed mb-4">
          {status === 'success' ? (
            <span className="font-bold text-romantic-red animate-pulse">
              My heart gates have opened for you! 🌸✨
            </span>
          ) : (
            <span className="font-bold">My heart lock is opened only by the correct order 🔒💘</span>
          )}
        </h1>

        <p className="text-xs md:text-sm text-neutral-600 font-sans leading-relaxed max-w-md mx-auto mb-8">
          {status === 'success' ? (
            'Taking you to the world of our eternal love and warm promises, my angel, the smile of my soul...'
          ) : (
            'My beloved Basma, arrange the words to reveal the secret of our true feelings since our special date, June 22, 2023'
          )}
        </p>

        {/* SLOT BOARD (Where selected words go) */}
        <div
          id="slot-board"
          className={`min-h-16 w-full bg-soft-blush/40 border-2 rounded-2xl p-3 flex flex-wrap gap-2.5 items-center justify-center transition-all duration-300 mb-6 ${
            status === 'success'
              ? 'border-romantic-red bg-romantic-red/5 shadow-[0_0_20px_rgba(140,28,63,0.15)]'
              : status === 'error'
              ? 'border-rose-600 bg-rose-50'
              : 'border-romantic-red/10 hover:border-romantic-red/30'
          }`}
        >
          {selectedWords.length === 0 ? (
            <span className="text-xs text-romantic-red/60 italic flex items-center gap-1.5 font-sans">
              <Eye className="w-3.5 h-3.5 text-romantic-red/40" /> Click the words below to arrange them here
            </span>
          ) : (
            selectedWords.map((word, index) => (
              <button
                key={`${word}-selected`}
                onClick={() => handleWordDeselect(word)}
                disabled={status === 'success'}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-white border border-romantic-red text-romantic-red shadow-sm flex items-center gap-2 cursor-pointer transform hover:-translate-y-0.5 transition active:scale-95 hover:bg-romantic-red hover:text-white"
              >
                <span>{word}</span>
                <span className="text-[10px] bg-romantic-red/10 px-1.5 py-0.5 rounded text-romantic-red group-hover:bg-white/20">
                  {index + 1}
                </span>
              </button>
            ))
          )}
        </div>

        {/* AVAILABLE POOL */}
        <div id="word-pool" className="mb-8">
          <p className="text-[10px] text-romantic-red/60 font-mono tracking-wider uppercase mb-4 flex items-center justify-center gap-1.5 font-bold">
            <Star className="w-3.5 h-3.5 text-gold-accent" /> Scrambled Words 🐾
          </p>
          <div className="flex flex-wrap gap-3 items-center justify-center min-h-12">
            {availableWords.map((word) => (
              <button
                key={`${word}-pool`}
                onClick={() => handleWordSelect(word)}
                disabled={status === 'success'}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-white border-2 border-white hover:border-romantic-red text-neutral-800 cursor-pointer transform hover:-translate-y-0.5 shadow-sm hover:shadow-md transition active:scale-95"
              >
                {word}
              </button>
            ))}
          </div>
        </div>

        {/* STATUS MESSAGES */}
        {status === 'error' && (
          <div
            id="error-msg"
            className="mb-6 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs text-center font-sans animate-[shake_0.5s_ease-in-out]"
          >
            {errorMessage}
          </div>
        )}

        {status === 'success' && (
          <div
            id="success-msg"
            className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-sans text-center flex flex-col items-center justify-center gap-2 animate-[pulse_1s_infinite]"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
              <Check className="w-4 h-4 text-emerald-600" />
            </div>
            <span className="font-semibold">Wonderful and complete! The order is correct and matches my heartbeat.. Let us begin! 🚀🌸</span>
          </div>
        )}

        {/* BUTTON ACTIONS */}
        <div className="flex gap-4 justify-center items-center">
          <button
            id="btn-puzzle-reset"
            onClick={handleReset}
            disabled={status === 'success' || selectedWords.length === 0}
            className="px-5 py-3.5 rounded-full border border-romantic-red/30 hover:border-romantic-red text-romantic-red hover:bg-romantic-red/5 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset
          </button>

          <button
            id="btn-puzzle-check"
            onClick={handleCheck}
            disabled={status === 'success' || isVerifying}
            className="px-8 py-3.5 rounded-full bg-romantic-red text-white flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest hover:bg-neutral-900 shadow-md shadow-romantic-red/10 cursor-pointer transition transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-40"
          >
            {isVerifying ? (
              <span className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Verifying...
              </span>
            ) : (
              <>
                <Check className="w-4 h-4" /> Check the Secret 💖
              </>
            )}
          </button>
        </div>
      </div>

      {/* Little Footer note */}
      <div className="absolute bottom-6 text-[10px] text-romantic-red/50 font-mono text-center tracking-wider">
        Our Special Story • Since June 22, 2023 • Created with Love by Mohamed
      </div>
    </div>
  );
}
