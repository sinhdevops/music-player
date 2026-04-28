import { ZingMp3 } from 'zingmp3-api-full';
import { Song } from '@/types/music';

function getBestThumbnail(item: any): string {
  const raw =
    item?.thumbnailM ||
    item?.thumbnailL ||
    item?.thumbnail ||
    'https://picsum.photos/seed/music/600/600';

  if (typeof raw !== 'string') return 'https://picsum.photos/seed/music/600/600';
  return raw.replace(/\/w\d+\//, '/w600/');
}

function mapSong(item: any): Song {
  const isPremium =
    item?.isVip === true ||
    item?.isPremium === true ||
    item?.streamingStatus === 2 ||
    item?.streamingStatus === '2';

  return {
    id: item?.encodeId || item?.id || '',
    title: item?.title || 'Unknown title',
    artist: item?.artistsNames || item?.artists?.map((a: any) => a.name).join(', ') || 'Unknown artist',
    thumbnail: getBestThumbnail(item),
    audioUrl: '',
    duration: item?.duration || 0,
    isPremium,
  };
}

export async function getStreamingById(id: string) {
  const result = await ZingMp3.getSong(id);
  return result?.data || null;
}

export async function getSearchSongs(query: string): Promise<Song[]> {
  const result = await ZingMp3.search(query);
  const rawItems = result?.data?.songs || result?.data?.items || [];
  if (!Array.isArray(rawItems)) return [];

  return rawItems
    .filter((item: any) => item?.type === 'song' || item?.encodeId)
    .map(mapSong)
    .filter((song: Song) => Boolean(song.id));
}

export async function getChartSongs(limit = 20): Promise<Song[]> {
  const chartHome = await ZingMp3.getChartHome();
  const rawItems =
    chartHome?.data?.RTChart?.items ||
    chartHome?.data?.rtChart?.items ||
    chartHome?.data?.song?.items ||
    [];

  if (!Array.isArray(rawItems)) return [];
  return rawItems
    .map(mapSong)
    .filter((song: Song) => Boolean(song.id))
    .slice(0, limit);
}

export async function getHomeSongs(limit = 18): Promise<Song[]> {
  const home = await ZingMp3.getHome();
  if (!(home && home.data && home.data.items)) return [];

  const songSection = home.data.items.find((i: any) => i.sectionType === 'new-release');
  if (!(songSection && songSection.items)) return [];

  const allSongs = [...(songSection.items.vPop || []), ...(songSection.items.others || [])];
  return allSongs.slice(0, limit).map(mapSong);
}

