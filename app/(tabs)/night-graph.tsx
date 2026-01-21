import { View, Text } from '@/components/Themed';
import {divs, typography} from '@/styles';
import NightGraph from '@/components/NightGraph';
import BodyActionLink from '@/components/BodyActionLink';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { useRefreshToken } from '@/storage/appStorage';

export default function NightGraphScreen() {
    const refreshToken = useRefreshToken();
    const [refreshKey, setRefreshKey] = useState(0);

    useFocusEffect(
        useCallback(() => {
            setRefreshKey(k => k + 1);
        }, [refreshToken])
    );

    return (
        <View style={divs.container}>
            <Text style={typography.titleL}>Night Graph</Text>

            <View style={divs.centerZone}>
                <NightGraph key={refreshKey} />
            </View>
            <BodyActionLink

                href="/(modals)/monthly-graph"
                label="Monthly history"
                iconName="calendar"
            />
        </View>
    );
}
