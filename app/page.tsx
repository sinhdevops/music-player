import HomeClient from '@/components/home/HomeClient';
import { getHomeSongs } from '@/lib/server/music';

export default async function HomePage() {
  const songs = await getHomeSongs(18).catch(() => []);
  return <HomeClient songs={songs} />;
}

