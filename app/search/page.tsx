import SongCard from '@/components/home/SongCard';
import { getSearchSongs } from '@/lib/server/music';

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = (params?.q || '').trim();
  const results = query ? await getSearchSongs(query).catch(() => []) : [];

  return (
    <div className="p-4 md:p-8">
      <form action="/search" method="get" className="relative max-w-xl mb-10">
        <input
          type="text"
          name="q"
          defaultValue={query}
          placeholder="Ban muon nghe gi?"
          className="w-full h-12 bg-white/10 hover:bg-white/20 focus:bg-white/20 transition-colors rounded-full px-5 outline-none text-sm font-medium"
        />
      </form>

      <h2 className="text-xl md:text-2xl font-bold mb-6">
        {query ? `Ket qua tim kiem cho "${query}"` : 'Kham pha tat ca'}
      </h2>

      {query && results.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <h3 className="text-xl font-bold mb-2">Khong tim thay ket qua</h3>
          <p className="text-zinc-400">Thu tu khoa khac de tim bai hat.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {results.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      )}
    </div>
  );
}

