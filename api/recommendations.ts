import { api } from './client';


export async function getSleepRecommendations(
    pinnedTitles: string[]
) {
    // If nothing pinned yet → get random
    if (pinnedTitles.length === 0) {
        const res = await api.get('/api/sleep/random');
        return res.data;
    }

    // Otherwise → similarity search
    const res = await api.post('/api/sleep/recommend', {
        recommendation_titles: pinnedTitles,
        k: 50,
        max_results: 20,
    });

    return res.data;
}

export async function getUserRecommendations(userId: string) {
    const res = await api.get('/api/user/recommendations', {
        params: { user_id: userId },
    });
    return res.data;
}

export async function addUserRecommendation(userId: string, recommendationId: string) {
    await api.post(
        '/api/user/recommendations/add',
        { recommendation_id: recommendationId },
        { params: { user_id: userId } }
    );
}

export async function removeUserRecommendation(userId: string, recommendationId: string) {
    await api.post(
        '/api/user/recommendations/remove',
        { recommendation_id: recommendationId },
        { params: { user_id: userId } }
    );
}
