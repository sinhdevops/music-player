import { Song } from '@/types/music';

const KEYS = {
  LIKED_SONGS: 'echostream_liked_songs',
  RECENT_PLAYS: 'echostream_recent_plays',
  PLAYLISTS: 'echostream_playlists',
};

export const storage = {
  getLikedSongs: (): Song[] => {
    if (typeof window === 'undefined') return [];
    const saved = localStorage.getItem(KEYS.LIKED_SONGS);
    return saved ? JSON.parse(saved) : [];
  },

  toggleLike: (song: Song): boolean => {
    const liked = storage.getLikedSongs();
    const index = liked.findIndex((s) => s.id === song.id);
    const newLiked = [...liked];
    let isLiked = false;

    if (index >= 0) {
      newLiked.splice(index, 1);
      isLiked = false;
    } else {
      newLiked.unshift(song);
      isLiked = true;
    }

    localStorage.setItem(KEYS.LIKED_SONGS, JSON.stringify(newLiked));
    return isLiked;
  },

  isLiked: (songId: string): boolean => {
    const liked = storage.getLikedSongs();
    return liked.some((s) => s.id === songId);
  },

  getRecentPlays: (): Song[] => {
    if (typeof window === 'undefined') return [];
    const saved = localStorage.getItem(KEYS.RECENT_PLAYS);
    return saved ? JSON.parse(saved) : [];
  },

  addRecentPlay: (song: Song) => {
    const recent = storage.getRecentPlays();
    const filtered = recent.filter((s) => s.id !== song.id);
    const newRecent = [song, ...filtered].slice(0, 50); // Keep last 50
    localStorage.setItem(KEYS.RECENT_PLAYS, JSON.stringify(newRecent));
  },
};
