import ZingChartClient from '@/components/chart/ZingChartClient';
import { getChartSongs } from '@/lib/server/music';

export default async function ZingChartPage() {
  const songs = await getChartSongs(20).catch(() => []);
  return <ZingChartClient songs={songs} />;
}

