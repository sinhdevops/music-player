'use client';

import React, { useEffect, useState } from 'react';
import { Song } from '@/types/music';
import { storage } from '@/lib/storage';
import SongCard from '@/components/home/SongCard';
import { Heart, Play } from 'lucide-react';
import { usePlayerStore } from '@/store/usePlayerStore';
import { motion } from 'motion/react';

export default function LikedSongsPage() {
  const [songs, setSongs] = useState<Song[]>([]);
  const { setCurrentSong, setQueue } = usePlayerStore();

  useEffect(() => {
    requestAnimationFrame(() => {
      setSongs(storage.getLikedSongs());
    });
  }, []);

  const handlePlayAll = () => {
    if (songs.length > 0) {
      setQueue(songs);
      setCurrentSong(songs[0]);
    }
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <div className="p-4 md:p-8 pb-6 flex items-end gap-4 md:gap-6 bg-gradient-to-b from-pink-900/40 to-transparent">
        <div className="hidden md:flex w-52 h-52 bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-500 rounded-md shadow-2xl flex items-center justify-center">
          <Heart size={80} fill="white" className="text-white" />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold uppercase tracking-wider">Danh sách phát</span>
          <h1 className="text-3xl md:text-8xl font-black tracking-tight">Bài hát đã thích</h1>
          <div className="flex items-center gap-2 mt-4">
            <span className="font-bold text-sm">Người dùng EchoStream</span>
            <span className="text-[#b3b3b3]">•</span>
            <span className="text-sm">{songs.length} bài hát</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="p-4 md:p-8 flex items-center gap-6 md:gap-8">
        <button 
          onClick={handlePlayAll}
          className="w-14 h-14 bg-indigo-500 rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-indigo-500/20"
        >
          <Play fill="white" className="text-white ml-1" size={28} />
        </button>
      </div>

      {/* List */}
      <div className="px-4 md:px-8 pb-10">
        {songs.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {songs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Heart size={64} className="text-[#2b2b2b] mb-4" />
            <h2 className="text-2xl font-bold mb-2">Bài hát bạn thích sẽ xuất hiện ở đây</h2>
            <p className="text-[#b3b3b3] mb-8">Lưu bài hát bằng cách nhấn vào biểu tượng trái tim.</p>
            <button 
              onClick={() => window.location.href = '/'}
              className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
            >
              Tìm bài hát
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

