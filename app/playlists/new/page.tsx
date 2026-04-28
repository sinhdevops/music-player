'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { storage } from '@/lib/storage';
import { Song } from '@/types/music';

export default function NewPlaylistPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [error, setError] = useState('');

  const sourceSongs = useMemo(() => {
    const recent = storage.getRecentPlays();
    const liked = storage.getLikedSongs();
    const map = new Map<string, Song>();
    [...recent, ...liked].forEach((song) => {
      if (!map.has(song.id)) map.set(song.id, song);
    });
    return Array.from(map.values());
  }, []);

  const toggleSong = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Vui long nhap ten playlist.');
      return;
    }

    const songs = sourceSongs.filter((song) => selectedIds.includes(song.id));
    storage.createPlaylist({
      name: name.trim(),
      description: description.trim(),
      songs,
    });

    router.push('/library');
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Tao Playlist Moi</h1>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm text-zinc-300">Ten playlist</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Vi du: Chill cuoi tuan"
            className="w-full h-11 rounded-lg bg-white/10 px-4 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-zinc-300">Mo ta (tuy chon)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Mo ta ngan cho playlist..."
            rows={3}
            className="w-full rounded-lg bg-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-3">
          <p className="text-sm text-zinc-300">Them bai hat (Recent + Liked)</p>
          {sourceSongs.length === 0 ? (
            <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-zinc-400">
              Chua co bai hat de them. Hay nghe hoac tim kiem bai hat truoc.
            </div>
          ) : (
            <div className="max-h-72 overflow-auto rounded-lg border border-white/10">
              {sourceSongs.map((song) => (
                <label
                  key={song.id}
                  className="flex items-center gap-3 px-4 py-3 border-b border-white/5 last:border-b-0 hover:bg-white/5 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(song.id)}
                    onChange={() => toggleSong(song.id)}
                    className="accent-indigo-500"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{song.title}</div>
                    <div className="text-xs text-zinc-400 truncate">{song.artist}</div>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="h-11 px-5 rounded-full bg-indigo-500 hover:bg-indigo-400 transition-colors font-semibold"
          >
            Tao Playlist
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="h-11 px-5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            Huy
          </button>
        </div>
      </form>
    </div>
  );
}

