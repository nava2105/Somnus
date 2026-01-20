import { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import BarChart, { DayData } from './BarChart';
import { getWeeklyData } from '@/api/graphs';
import { getUser } from '@/storage/appStorage';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function WeeklySleepChart() {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    const [data, setData] = useState<DayData[] | null>(null);

    useEffect(() => {
        (async () => {
            const user = await getUser();
            if (!user?.user_id) return;

            const weekly = await getWeeklyData(user.user_id);
            setData(weekly);
        })();
    }, []);

    if (!data) {
        return <ActivityIndicator color={colors.tint} />;
    }

    return <BarChart data={data} height={90}/>;
}
