'use client';

import React, { useEffect, useMemo } from 'react';
import { Song } from '@/types/music';
import SongCard from '@/components/home/SongCard';
import { usePlayerStore } from '@/store/usePlayerStore';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import Image from 'next/image';

interface HomeClientProps {
  songs: Song[];
}

export default function HomeClient({ songs }: HomeClientProps) {
  const { setQueue, setCurrentSong } = usePlayerStore();

  useEffect(() => {
    setQueue(songs);
  }, [setQueue, songs]);

  const quickMixSongs = useMemo(() => songs.slice(0, 6), [songs]);
  const suggestionSongs = useMemo(() => songs.slice().reverse(), [songs]);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Chao buoi sang';
    if (hour < 18) return 'Chao buoi chieu';
    return 'Chao buoi toi';
  };

  return (
    <div className="p-4 md:p-8 pb-10">
      <header className="mb-8">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl md:text-3xl font-bold tracking-tight mb-6"
        >
          {greeting()}
        </motion.h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {quickMixSongs.map((song, idx) => (
            <motion.div
              key={`quick-${song.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="flex items-center gap-4 bg-white/5 hover:bg-white/10 transition-colors rounded-md overflow-hidden cursor-pointer group"
              onClick={() => setCurrentSong(song)}
            >
              <div className="relative w-20 h-20 flex-shrink-0 shadow-lg">
                <Image
                  src={song.thumbnail}
                  alt={song.title}
                  fill
                  sizes="80px"
                  quality={95}
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-bold truncate pr-4">{song.title}</span>
              <div className="ml-auto mr-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center shadow-xl">
                  <Play fill="white" className="text-white ml-1" size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </header>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Moi phat hanh</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {songs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Goi y cho ban</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {suggestionSongs.map((song) => (
            <SongCard key={`suggestion-${song.id}`} song={song} />
          ))}
        </div>
      </section>
    </div>
  );
}

