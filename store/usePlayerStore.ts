import { create } from 'zustand';
import { PlayerState, Song } from '@/types/music';

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentSong: null,
  isPlaying: false,
  volume: 0.7,
  queue: [],
  currentIndex: -1,

  setCurrentSong: async (song: Song) => {
    const { queue } = get();
    const index = queue.findIndex((s) => s.id === song.id);
    
    // Set song immediately to update UI
    set({ 
      currentSong: song, 
      isPlaying: true,
      currentIndex: index >= 0 ? index : get().currentIndex 
    });

    // If audioUrl is empty or placeholder, fetch the real one
    if (!song.audioUrl || song.audioUrl.includes('api.zingmp3.vn')) {
      try {
        const response = await fetch(`/api/music?id=${song.id}`);
        if (!response.ok) {
          console.error('Stream request failed:', response.status, response.statusText);
          set({ isPlaying: false });
          return;
        }

        const result = await response.json();
        const stream = result?.data;
        const audioUrl =
          stream?.['128'] ||
          stream?.['320'] ||
          stream?.['lossless'] ||
          null;

        if (audioUrl) {
          set({
            currentSong: { 
              ...song, 
              audioUrl
            }
          });
        } else {
          console.error('No playable stream found for song:', song.id);
          set({ isPlaying: false });
        }
      } catch (error) {
        console.error('Failed to fetch real audio URL:', error);
        set({ isPlaying: false });
      }
    }
  },

  setIsPlaying: (isPlaying: boolean) => set({ isPlaying }),

  setVolume: (volume: number) => set({ volume }),

  setQueue: (songs: Song[]) => set({ queue: songs }),

  playNext: () => {
    const { queue, currentIndex, setCurrentSong } = get();
    if (queue.length === 0) return;
    
    const nextIndex = (currentIndex + 1) % queue.length;
    setCurrentSong(queue[nextIndex]);
  },

  playPrev: () => {
    const { queue, currentIndex, setCurrentSong } = get();
    if (queue.length === 0) return;
    
    const prevIndex = (currentIndex - 1 + queue.length) % queue.length;
    setCurrentSong(queue[prevIndex]);
  },

  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
}));
