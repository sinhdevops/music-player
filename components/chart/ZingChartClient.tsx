'use client';

import React, { useCallback, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { Song } from '@/types/music';
import { usePlayerStore } from '@/store/usePlayerStore';
import { BarChart3, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

function formatDuration(seconds: number): string {
  if (!seconds || Number.isNaN(seconds)) return '--:--';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

interface ZingChartClientProps {
  songs: Song[];
}

export default function ZingChartClient({ songs }: ZingChartClientProps) {
  const { setQueue, setCurrentSong, currentSong, isPlaying } = usePlayerStore();

  useEffect(() => {
    setQueue(songs);
  }, [setQueue, songs]);

  const rankedSongs = useMemo(() => songs, [songs]);
  const handlePlaySong = useCallback((song: Song) => {
    setCurrentSong(song);
  }, [setCurrentSong]);

  return (
    <div className="p-4 md:p-8 pb-24">
      <div className="flex items-center gap-3 mb-8">
        <BarChart3 size={28} className="text-indigo-400" />
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Zing Chart</h1>
      </div>

      {rankedSongs.length === 0 ? (
        <div className="text-zinc-400">Khong co du lieu bang xep hang.</div>
      ) : (
        <div className="rounded-xl border border-white/10 overflow-hidden bg-white/5">
          {rankedSongs.map((song, index) => {
            const isActive = currentSong?.id === song.id && isPlaying;
            return (
              <button
                key={song.id}
                onClick={() => handlePlaySong(song)}
                className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors border-b border-white/5 last:border-b-0"
              >
                <div className="flex items-center gap-4">
                  <div className={cn('w-8 text-center text-3xl font-extrabold', index < 3 ? 'text-indigo-400' : 'text-zinc-400')}>
                    {index + 1}
                  </div>

                  <div className="relative w-14 h-14 rounded-md overflow-hidden shrink-0">
                    <Image
                      src={song.thumbnail}
                      alt={song.title}
                      fill
                      sizes="56px"
                      quality={95}
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className={cn('font-semibold flex items-center gap-2', isActive ? 'text-indigo-300' : 'text-white')}>
                      <span className="truncate">{song.title}</span>
                      {song.isPremium && (
                        <span className="shrink-0 inline-flex items-center rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-black">
                          PREMIUM
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-zinc-400 truncate">{song.artist}</div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-sm text-zinc-400 w-12 text-right">{formatDuration(song.duration)}</div>
                    <div className={cn('w-8 h-8 rounded-full flex items-center justify-center', isActive ? 'bg-indigo-500 text-white' : 'bg-white/10 text-zinc-300')}>
                      <Play size={14} className="ml-0.5" />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

