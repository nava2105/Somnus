import { api } from './client';

export async function getSleepDistribution(userId: string) {
    const res = await api.get('/api/sleep/sleep-distribution', {
        params: { user_id: userId },
    });
    return res.data; // { asleep, awake, pickups }
}

export async function getSleepScore(userId: string) {
    const res = await api.get('/api/sleep/score', {
        params: { user_id: userId },
    });
    return res.data.score;
}

export async function getWeeklyData(userId: string) {
    const res = await api.get('/api/sleep/weekly-data', {
        params: { user_id: userId },
    });
    return res.data;
}
