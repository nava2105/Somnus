import { ActivityIndicator } from 'react-native';
import {  useFocusEffect } from 'expo-router';
import { View } from '@/components/Themed';
import { divs } from '@/styles';
import MonthlyGraph from '@/components/MonthlyGraph';
import { getMonthlyData } from '@/api/graphs';
import { getUser, useRefreshToken } from '@/storage/appStorage';
import { useCallback, useState } from 'react';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import ModalHeader from "@/components/ModalHeader";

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
            <ModalHeader title={"Monthly history"}/>

            {!data ? (
                <ActivityIndicator color={colors.tint} />
            ) : (
                <MonthlyGraph data={data} />
            )}
        </View>
    );
}
