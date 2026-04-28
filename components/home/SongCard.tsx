'use client';

import React, { memo, useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { Play, Pause, Heart } from 'lucide-react';
import { Song } from '@/types/music';
import { usePlayerStore } from '@/store/usePlayerStore';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { storage } from '@/lib/storage';

interface SongCardProps {
  song: Song;
}

const SongCard = ({ song }: SongCardProps) => {
  const { currentSong, isPlaying, setCurrentSong, setIsPlaying } = usePlayerStore();
  const [isLiked, setIsLiked] = useState(false);
  
  const isSelected = currentSong?.id === song.id;
  const isThisPlaying = isSelected && isPlaying;

  useEffect(() => {
    requestAnimationFrame(() => {
      setIsLiked(storage.isLiked(song.id));
    });
  }, [song.id]);

  const handlePlay = useCallback((e: React.MouseEvent) => {
    // If clicking the heart, don't play
    if ((e.target as HTMLElement).closest('.like-button')) return;

    if (isSelected) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
    }
  }, [isPlaying, isSelected, setCurrentSong, setIsPlaying, song]);

  const handleLike = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const newState = storage.toggleLike(song);
    setIsLiked(newState);
  }, [song]);

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "group relative p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer flex flex-col gap-3",
        isSelected && "bg-white/10"
      )}
      onClick={handlePlay}
    >
      <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg border border-white/5">
        <Image 
          src={song.thumbnail} 
          alt={song.title} 
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
          quality={95}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {/* Play Button Overlay */}
        <div className={cn(
          "absolute right-2 bottom-2 w-12 h-12 bg-indigo-500 rounded-full shadow-2xl flex items-center justify-center translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100",
          isSelected && "opacity-100 translate-y-0"
        )}>
          {isThisPlaying ? (
            <Pause className="text-white fill-current" size={24} />
          ) : (
            <Play className="text-white ml-1 fill-current" size={24} />
          )}
        </div>

        {isThisPlaying && (
          <div className="absolute left-2 bottom-2 flex items-end gap-[2px] h-4">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: [4, 12, 6, 16, 4] }}
                transition={{ 
                  duration: 0.6, 
                  repeat: Infinity, 
                  delay: i * 0.1,
                  ease: "easeInOut"
                }}
                className="w-1 bg-indigo-400 rounded-full"
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-1">
          <div className="min-w-0 flex items-center gap-2">
            <h3 className={cn(
              "text-sm font-bold truncate",
              isSelected ? "text-indigo-400" : "text-white"
            )}>
              {song.title}
            </h3>
            {song.isPremium && (
              <span className="shrink-0 inline-flex items-center rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-black">
                PREMIUM
              </span>
            )}
          </div>
          <button 
            onClick={handleLike}
            className={cn(
              "like-button transition-colors",
              isLiked ? "text-indigo-400" : "text-zinc-500 hover:text-white"
            )}
          >
            <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
          </button>
        </div>
        <p className="text-xs text-zinc-500 truncate font-medium">
          {song.artist}
        </p>
      </div>
    </motion.div>
  );
};

export default memo(SongCard);
