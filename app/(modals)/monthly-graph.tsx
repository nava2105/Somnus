import { ActivityIndicator } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { View, Text } from '@/components/Themed';
import { divs, spaces, typography } from '@/styles';
import { ThemedButton } from '@/components/ThemedButton';
import MonthlyGraph from '@/components/MonthlyGraph';
import { getMonthlyData } from '@/api/graphs';
import { getUser, useRefreshToken } from '@/storage/appStorage';
import { useCallback, useState } from 'react';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function MonthlyGraphScreen() {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    const refreshToken = useRefreshToken();
    const [data, setData] = useState<any[] | null>(null);

    const load = useCallback(async () => {
        const user = await getUser();
        if (!user?.user_id) {
            setData([]);
            return;
        }
        const monthly = await getMonthlyData(user.user_id);
        setData(monthly);
    }, []);

    useFocusEffect(
        useCallback(() => {
            load();
        }, [refreshToken, load])
    );

    return (
        <View style={divs.container}>
            <Text style={[typography.titleL, spaces.spaceXl]}>
                Monthly history
            </Text>

            {!data ? (
                <ActivityIndicator color={colors.tint} />
            ) : (
                <MonthlyGraph data={data} />
            )}

            <View style={[divs.centerItems, spaces.bothSpaceLg]}>
                <ThemedButton title="Close" onPress={() => router.back()} />
            </View>
        </View>
    );
}
