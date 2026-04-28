'use client';

import React, { useEffect, useState } from 'react';
import { Song } from '@/types/music';
import { storage } from '@/lib/storage';
import SongCard from '@/components/home/SongCard';
import { Library as LibraryIcon, Clock, Heart, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';

export default function LibraryPage() {
  const [recent, setRecent] = useState<Song[]>([]);
  const [likedCount, setLikedCount] = useState(0);

  useEffect(() => {
    requestAnimationFrame(() => {
      setRecent(storage.getRecentPlays());
      setLikedCount(storage.getLikedSongs().length);
    });
  }, []);

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center gap-3 md:gap-4 mb-8">
        <LibraryIcon size={32} />
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Thư viện của bạn</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {/* Liked Songs Tile */}
        <Link href="/collection/tracks">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="h-64 bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-500 rounded-lg p-6 flex flex-col justify-end relative overflow-hidden group shadow-xl"
          >
            <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-40 transition-opacity">
              <Heart size={120} fill="white" />
            </div>
            <div className="z-10">
              <h2 className="text-3xl font-bold mb-2">Bài hát đã thích</h2>
              <p className="text-sm font-medium">{likedCount} bài hát</p>
            </div>
          </motion.div>
        </Link>

        {/* Create Playlist Tile */}
        <Link href="#">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="h-64 bg-[#181818] border border-dashed border-[#2b2b2b] hover:border-[#1DB954] rounded-lg p-6 flex flex-col items-center justify-center gap-4 group transition-colors shadow-xl"
          >
            <div className="w-16 h-16 bg-[#2b2b2b] group-hover:bg-[#1DB954] rounded-full flex items-center justify-center transition-colors">
              <Plus size={32} className="group-hover:text-black transition-colors" />
            </div>
            <span className="font-bold text-xl group-hover:text-[#1DB954] transition-colors">Tạo danh sách phát</span>
          </motion.div>
        </Link>
      </div>

      {recent.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-6 text-[#b3b3b3]">
            <Clock size={20} />
            <h2 className="text-xl font-bold text-white">Nghe gần đây</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {recent.map((song) => (
              <SongCard key={`lib-recent-${song.id}`} song={song} />
            ))}
          </div>
        </section>
      )}

      {recent.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center text-center">
            <Clock size={48} className="text-[#2b2b2b] mb-4" />
            <h3 className="text-xl font-bold mb-2">Chưa có bài hát nào</h3>
            <p className="text-[#b3b3b3]">Bắt đầu khám phá âm nhạc ngay!</p>
        </div>
      )}
    </div>
  );
}

