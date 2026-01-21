import { useWindowDimensions } from 'react-native';
import { View, Text } from '@/components/Themed';
import SleepStartButton from '@/components/SleepStartButton';
import SleepSummary from '@/components/SleepSummary';
import WeeklySleepChart from '@/components/WeeklySleepChart';
import BodyActionLink from "@/components/BodyActionLink";
import { divs, typography } from "@/styles";
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { useRefreshToken } from '@/storage/appStorage';

export default function HomeScreen() {
    const { width } = useWindowDimensions();
    const buttonSize = Math.min(width * 0.25, 140);

    const refreshToken = useRefreshToken();
    const [refreshKey, setRefreshKey] = useState(0);

    useFocusEffect(
        useCallback(() => {
            setRefreshKey(k => k + 1);
        }, [refreshToken])
    );

    return (
        <View style={divs.container}>
            <Text style={typography.titleL}>Home</Text>

            <BodyActionLink
                href="/(modals)/sleep-recommendations"
                label="Recommendations"
                iconName="list"
            />

            <SleepSummary key={`summary-${refreshKey}`} />

            <SleepStartButton size={buttonSize} />

            <BodyActionLink
                href="/(modals)/music-recommendations"
                label="Trouble sleeping"
                iconName="eye-slash"
                position="left"
            />

            <WeeklySleepChart key={`weekly-${refreshKey}`} />
        </View>
    );
}
