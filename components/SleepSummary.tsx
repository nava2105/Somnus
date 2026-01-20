import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';

import ArcChart from './ArcChart';
import ScoreDisplay from './ScoreDisplay';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { getSleepDistribution, getSleepScore } from '@/api/graphs';
import { getUser } from '@/storage/appStorage';
import IconTextRow from "@/components/IconTextRow";
import {divs, spaces} from "@/styles";

export default function SleepSummary() {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    const [userId, setUserId] = useState<string | null>(null);
    const [score, setScore] = useState<number | null>(null);
    const [distribution, setDistribution] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            const user = await getUser();
            if (!user?.user_id) {
                setLoading(false);
                return;
            }

            setUserId(user.user_id);

            const [dist, sc] = await Promise.all([
                getSleepDistribution(user.user_id),
                getSleepScore(user.user_id),
            ]);

            setDistribution(dist);
            setScore(sc);
            setLoading(false);
        })();
    }, []);

    if (loading || !score || !distribution) {
        return <ActivityIndicator color={colors.tint} />;
    }

    return (
        <View>
            <View style={divs.center}>
                <ArcChart
                    sections={[
                        { value: distribution.asleep, color: colors.asleepColor },
                        { value: distribution.awake, color: colors.awakeColor },
                        { value: distribution.pickups, color: colors.pickupColor },
                    ]}
                />
                <ScoreDisplay score={score} />
            </View>
            <View style={[divs.centerItems, spaces.spaceMd]}>
                <IconTextRow iconName={"bed"} text={"Asleep time"} color={colors.asleepColor}></IconTextRow>
                <IconTextRow iconName={"eye"} text={"Awake time"} color={colors.awakeColor}></IconTextRow>
                <IconTextRow iconName={"mobile"} text={"Mobile pickups"} color={colors.pickupColor}></IconTextRow>
            </View>
        </View>
    );
}
