// api/music.ts
import { api } from './client';

export interface Song {
    title: string;
    composer: string;
    mp3_url: string;
}

export interface SongRecommendation extends Song {
    similarity_score: number;
}

/**
 * Get first 5 random songs
 */
export async function getRandomSongs(): Promise<Song[]> {
    const res = await api.get<Song[]>('/api/songs/random');
    return res.data;
}

/**
 * Get recommended songs based on a selected song
 */
export async function getSongRecommendations(
    songTitle: string,
    k = 50,
    maxResults = 20
): Promise<SongRecommendation[]> {
    const res = await api.post<SongRecommendation[]>(
        '/api/songs/recommend',
        {
            song_title: songTitle,
            k,
            max_results: maxResults,
        }
    );
    return res.data;
}
