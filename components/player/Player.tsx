'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { 
  Play, Pause, SkipBack, SkipForward, Volume2, 
  Repeat, Shuffle, Maximize2, ListMusic, Heart
} from 'lucide-react';
import { usePlayerStore } from '@/store/usePlayerStore';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { storage } from '@/lib/storage';

const Player = () => {
  const { 
    currentSong, isPlaying, volume, togglePlay, 
    playNext, playPrev, setIsPlaying, setVolume 
  } = usePlayerStore();
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioSrc = currentSong?.audioUrl?.trim() || undefined;

  useEffect(() => {
    if (audioRef.current) {
      if (!audioSrc) {
        audioRef.current.pause();
        setIsPlaying(false);
        return;
      }

      if (isPlaying) {
        audioRef.current.play().catch(() => {
            // Handle autoplay restrictions
            setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong, audioSrc, setIsPlaying]);

  useEffect(() => {
    if (currentSong) {
      storage.addRecentPlay(currentSong);
    }
  }, [currentSong]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const onTimeUpdate = useCallback(() => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  }, []);

  const handleSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setProgress(time);
    }
  }, []);

  const formatTime = useCallback((time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }, []);

  const progressPercent = useMemo(() => ((progress / duration) * 100 || 0), [duration, progress]);

  if (!currentSong) return null;

  return (
    <motion.footer 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-14 md:bottom-0 left-0 right-0 h-20 md:h-24 bg-black/90 backdrop-blur-xl border-t border-zinc-900 px-3 md:px-6 flex items-center justify-between z-50 overflow-hidden"
    >
      <audio 
        ref={audioRef} 
        src={audioSrc}
        onTimeUpdate={onTimeUpdate}
        onEnded={playNext}
      />

      {/* Song Info */}
      <div className="flex items-center gap-3 md:gap-4 w-[48%] md:w-[30%] min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSong.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden shadow-lg shrink-0"
          >
            <Image 
              src={currentSong.thumbnail} 
              alt={currentSong.title} 
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
        <div className="flex flex-col min-w-0">
          <h4 className="text-xs md:text-sm font-bold text-white hover:underline cursor-pointer truncate">
            {currentSong.title}
          </h4>
          <p className="text-[11px] md:text-xs text-zinc-400 hover:underline hover:text-white cursor-pointer truncate">
            {currentSong.artist}
          </p>
        </div>
        <button className="ml-auto md:ml-2 text-zinc-400 hover:text-indigo-500 transition-colors hidden md:inline-flex">
          <Heart size={16} />
        </button>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center gap-2 max-w-[40%] md:max-w-[40%] w-full">
        <div className="flex items-center gap-3 md:gap-6">
          <button className="text-zinc-500 hover:text-white transition-colors hidden md:inline-flex">
            <Shuffle size={16} />
          </button>
          <button 
            onClick={playPrev}
            className="text-zinc-200 hover:text-white transition-colors"
          >
            <SkipBack size={20} className="md:w-6 md:h-6" fill="currentColor" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center bg-white rounded-full hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="text-black fill-current" size={18} />
            ) : (
              <Play className="text-black ml-0.5 md:ml-1 fill-current" size={18} />
            )}
          </button>
          <button 
            onClick={playNext}
            className="text-zinc-200 hover:text-white transition-colors"
          >
            <SkipForward size={20} className="md:w-6 md:h-6" fill="currentColor" />
          </button>
          <button className="text-zinc-500 hover:text-white transition-colors hidden md:inline-flex">
            <Repeat size={16} />
          </button>
        </div>

        <div className="hidden md:flex items-center gap-3 w-full group">
          <span className="text-[10px] text-zinc-400 w-10 text-right">{formatTime(progress)}</span>
          <div className="relative flex-1 h-1 flex items-center bg-zinc-800 rounded-full overflow-hidden">
            <input 
              type="range"
              min="0"
              max={duration || 0}
              value={progress}
              onChange={handleSeek}
              className="absolute w-full h-1 opacity-0 z-20 cursor-pointer"
            />
            <div 
              className="h-full bg-indigo-500 transition-all duration-100"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-[10px] text-zinc-400 w-10">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Extra Controls */}
      <div className="hidden md:flex items-center justify-end gap-3 w-[30%]">
        <button className="text-zinc-400 hover:text-white transition-colors">
          <ListMusic size={18} />
        </button>
        <div className="flex items-center gap-2 w-24 group">
          <Volume2 size={18} className="text-zinc-400" />
          <div className="relative flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
            <input 
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="absolute w-full h-1 opacity-0 z-20 cursor-pointer"
            />
            <div 
              className="h-full bg-zinc-400 transition-all duration-100"
              style={{ width: `${volume * 100}%` }}
            />
          </div>
        </div>
        <button className="text-zinc-400 hover:text-white transition-colors">
          <Maximize2 size={18} />
        </button>
      </div>
    </motion.footer>
  );
};

export default Player;
