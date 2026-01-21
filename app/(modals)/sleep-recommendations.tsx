import { View, Text } from '@/components/Themed';
import { useEffect, useState, useCallback } from 'react';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import RecommendationList from '@/components/RecommendationList';
import { typography, divs, spaces } from '@/styles';

import {
    getPinnedRecommendations,
    savePinnedRecommendations,
    getUser,
} from '@/storage/appStorage';

import {
    getUserRecommendations,
    addUserRecommendation,
    removeUserRecommendation,
    getSleepRecommendations,
} from '@/api/recommendations';

import { ThemedButton } from '@/components/ThemedButton';
import { router } from 'expo-router';

export default function SleepRecommendationsScreen() {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    const [loading, setLoading] = useState(true);
    const [pinned, setPinned] = useState<any[]>([]);
    const [suggested, setSuggested] = useState<any[]>([]);

    const load = useCallback(async () => {
        setLoading(true);

        const user = await getUser();
        if (!user?.user_id) {
            setLoading(false);
            return;
        }

        const backendPinned = await getUserRecommendations(user.user_id);
        await savePinnedRecommendations(backendPinned);

        const pinnedLocal = await getPinnedRecommendations();
        const pinnedIds = pinnedLocal.map((r) => r.id);

        const suggestedRemote = await getSleepRecommendations(
            pinnedLocal.map((r) => r.title)
        );

        const filteredSuggested = suggestedRemote.filter(
            (r: any) => !pinnedIds.includes(r.id)
        );

        setPinned(pinnedLocal);
        setSuggested(filteredSuggested);
        setLoading(false);
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    async function togglePin(rec: any) {
        const user = await getUser();
        if (!user?.user_id) return;

        const isPinned = pinned.some((p) => p.id === rec.id);

        if (isPinned) {
            await removeUserRecommendation(user.user_id, rec.id);
        } else {
            await addUserRecommendation(user.user_id, rec.id);
        }

        await load();
    }

    return (
        <View style={divs.container}>
            <Text style={typography.titleL}>
                Sleep recommendations
            </Text>

            <RecommendationList
                data={[...pinned, ...suggested]}
                pinnedIds={pinned.map((r) => r.id)}
                onTogglePin={(id) => {
                    const rec =
                        pinned.find((r) => r.id === id) ||
                        suggested.find((r) => r.id === id);
                    if (rec) togglePin(rec);
                }}
            />

            <View style={[divs.centerItems, spaces.bothSpaceLg]}>
                <ThemedButton
                    title="Close"
                    onPress={() => router.back()}
                />
            </View>
        </View>
    );
}
