import { ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { View, Text } from '@/components/Themed';
import {divs, spaces, typography} from '@/styles';
import { ThemedButton } from '@/components/ThemedButton';

import MonthlyGraph from '@/components/MonthlyGraph';
import { getMonthlyData } from '@/api/graphs';
import { getUser } from '@/storage/appStorage';
import { useEffect, useState } from 'react';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function MonthlyGraphScreen() {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    const [data, setData] = useState<any[] | null>(null);

    useEffect(() => {
        (async () => {
            const user = await getUser();
            if (!user?.user_id) {
                setData([]);
                return;
            }

            const monthly = await getMonthlyData(user.user_id);
            setData(monthly);
        })();
    }, []);

    return (
        <View style={divs.container}>
            <Text style={[typography.titleL, spaces.spaceXl]}>Monthly history</Text>
            <View style={spaces.spaceLg}>

                {!data ? (
                    <ActivityIndicator color={colors.tint} />
                ) : (
                    <MonthlyGraph data={data} />
                )}
            </View>
            <View style={divs.centerItems}>
                <ThemedButton title="Close" onPress={() => router.back()} />
            </View>
        </View>
    );
}
