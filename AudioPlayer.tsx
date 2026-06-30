/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Music, Heart } from 'lucide-react';

interface AudioPlayerProps {
  autoPlayStarted: boolean;
}

export default function AudioPlayer({ autoPlayStarted }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  // Trigger play when grandparent signals that the journey has started
  useEffect(() => {
    if (autoPlayStarted) {
      setIsPlaying(true);
    }
  }, [autoPlayStarted]);

  const togglePlay = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);

    if (iframeRef.current && iframeRef.current.contentWindow) {
      const command = nextState ? 'playVideo' : 'pauseVideo';
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: command, args: [] }),
        '*'
      );
    }
  };

  const toggleMute = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);

    if (iframeRef.current && iframeRef.current.contentWindow) {
      const command = nextState ? 'mute' : 'unMute';
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: command, args: [] }),
        '*'
      );
    }
  };

  return (
    <div
      id="romantic-audio-player"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white/95 backdrop-blur-md border border-romantic-red/20 p-3 rounded-full shadow-lg shadow-romantic-red/5 transition-all duration-500 hover:border-romantic-red/40 group"
    >
      {/* Hidden YouTube Iframe to stream music */}
      {isPlaying && (
        <iframe
          ref={iframeRef}
          className="absolute w-0 h-0 opacity-0 pointer-events-none"
          src={`https://www.youtube.com/embed/1KmgmaHDgHs?autoplay=1&mute=${isMuted ? 1 : 0}&loop=1&playlist=1KmgmaHDgHs&enablejsapi=1&controls=0`}
          title="Romantic Background Music"
          allow="autoplay; encrypted-media"
        />
      )}

      {/* Rotating Vinyl / CD disc with cute cat/heart */}
      <div 
        id="spinning-disc"
        className={`w-10 h-10 rounded-full bg-romantic-red flex items-center justify-center relative overflow-hidden transition-transform duration-1000 ${
          isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''
        }`}
      >
        <div className="absolute inset-1 rounded-full border border-white/40 border-dashed" />
        <Heart className="w-5 h-5 text-white fill-white animate-pulse" />
      </div>

      {/* Song details */}
      <div id="player-details" className="hidden md:flex flex-col pr-2">
        <span className="text-xs font-bold text-romantic-red tracking-wide font-sans">
          Basma's Love Symphony
        </span>
        <span className="text-[10px] text-neutral-500 font-mono flex items-center gap-1">
          <Music className="w-2.5 h-2.5 text-romantic-red" /> Connecting Hearts
        </span>
      </div>

      {/* Pulsing Visualizer Waves */}
      <div id="visualizer-waves" className="flex items-end gap-0.5 h-6 px-1">
        {[1, 2, 3, 4, 5].map((bar) => {
          const delays = ['0.1s', '0.4s', '0.2s', '0.5s', '0.3s'];
          const heights = ['h-3', 'h-5', 'h-4', 'h-6', 'h-2'];
          return (
            <div
              key={bar}
              style={{
                animationDelay: delays[bar - 1],
                animationDuration: isPlaying ? '1s' : '0s',
              }}
              className={`w-0.75 ${heights[bar - 1]} bg-romantic-red rounded-full transition-all origin-bottom ${
                isPlaying ? 'animate-[bounce_1s_infinite_alternate]' : 'h-1'
              }`}
            />
          );
        })}
      </div>

      {/* Action Controls */}
      <div id="player-controls" className="flex items-center gap-1.5">
        <button
          id="btn-play-pause"
          onClick={togglePlay}
          className="w-8 h-8 rounded-full bg-romantic-red/10 hover:bg-romantic-red/20 text-romantic-red flex items-center justify-center transition-colors"
          title={isPlaying ? 'Pause Love Song' : 'Play Love Song'}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-romantic-red" />
          ) : (
            <Play className="w-4 h-4 translate-x-0.5 text-romantic-red" />
          )}
        </button>

        <button
          id="btn-mute"
          onClick={toggleMute}
          className="w-8 h-8 rounded-full bg-romantic-red/5 hover:bg-romantic-red/15 text-romantic-red flex items-center justify-center transition-colors"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-neutral-400" />
          ) : (
            <Volume2 className="w-4 h-4 text-romantic-red" />
          )}
        </button>
      </div>
    </div>
  );
}
