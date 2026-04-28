import { NextResponse } from 'next/server';
import {
  getChartSongs,
  getHomeSongs,
  getSearchSongs,
  getStreamingById,
} from '@/lib/server/music';

export const runtime = 'nodejs';
export const preferredRegion = ['sin1', 'hkg1'];
export const dynamic = 'force-dynamic';

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return 'Unknown error';
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  const id = searchParams.get('id');
  const chart = searchParams.get('chart');

  try {
    if (id) {
      try {
        const streaming = await getStreamingById(id);
        if (streaming) {
          return NextResponse.json({ data: streaming });
        }
      } catch (error) {
        console.error('ZingMp3 streaming error:', error);
      }

      return NextResponse.json({ error: 'Zing stream unavailable', data: null }, { status: 502 });
    }

    if (query) {
      try {
        const songs = await getSearchSongs(query);
        return NextResponse.json({ data: songs });
      } catch (error) {
        console.error('ZingMp3 search error:', error);
      }

      return NextResponse.json({ data: [], error: 'Zing search unavailable' }, { status: 502 });
    }

    if (chart) {
      try {
        const songs = await getChartSongs(20);
        return NextResponse.json({ data: songs });
      } catch (error) {
        console.error('ZingMp3 chart error:', error);
      }

      return NextResponse.json({ data: [], error: 'Zing chart unavailable' }, { status: 502 });
    }

    try {
      const songs = await getHomeSongs(18);
      return NextResponse.json({ data: songs });
    } catch (error) {
      console.error('ZingMp3 home error:', error);
      return NextResponse.json({ data: [], error: 'Zing home unavailable' }, { status: 502 });
    }
  } catch (error) {
    console.error('ZingMp3 API Error:', error);
    return NextResponse.json(
      {
        data: [],
        error: 'Failed to fetch Zing MP3 data',
        details: getErrorMessage(error),
      },
      { status: 500 }
    );
  }
}
