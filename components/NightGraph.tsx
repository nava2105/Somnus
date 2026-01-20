import React, { useEffect, useMemo, useState } from 'react';
import {
    ScrollView,
    View,
    useWindowDimensions,
    ActivityIndicator,
} from 'react-native';
import Svg, { Path, Line, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Text } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { getNightPattern } from '@/api/graphs';
import { getUser } from '@/storage/appStorage';
import {divs, typography} from "@/styles";

type NightPoint = {
    time: string;
    value: number; // 0..1
};

type NightEvent = {
    time: string;
    type: 'pickup' | 'wakeup';
};

export default function NightGraph() {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];
    const { width, height } = useWindowDimensions();

    const [points, setPoints] = useState<NightPoint[]>([]);
    const [events, setEvents] = useState<NightEvent[]>([]);
    const [loading, setLoading] = useState(true);

    /* 🔁 Fetch night pattern here */
    useEffect(() => {
        let mounted = true;

        async function load() {
            try {
                const user = await getUser();
                if (!user?.user_id) {
                    console.warn('⚠️ NightGraph: no user found in storage');
                    return;
                }

                const data = await getNightPattern(user.user_id);

                if (!mounted) return;

                setPoints(data.points ?? []);
                setEvents(data.events ?? []);
            } catch (err) {
                console.error('❌ NightGraph load failed', err);
            } finally {
                if (mounted) setLoading(false);
            }
        }

        load();
        return () => {
            mounted = false;
        };
    }, []);

    /* 📐 Graph layout */
    const chartHeight = Math.min(300, height * 0.35);
    const spacing = 32;
    const margin = { top: 24, bottom: 40, left: 20, right: 20 };

    const chartWidth = Math.max(
        width,
        points.length * spacing + margin.left + margin.right
    );

    const x = (i: number) => margin.left + i * spacing;
    const y = (v: number) =>
        margin.top +
        (chartHeight - margin.top - margin.bottom) * (1 - v);

    const areaPath = useMemo(() => {
        if (points.length < 2) return '';
        let d = `M ${x(0)} ${chartHeight - margin.bottom}`;
        d += ` L ${x(0)} ${y(points[0].value)}`;

        points.forEach((p, i) => {
            d += ` L ${x(i)} ${y(p.value)}`;
        });

        d += ` L ${x(points.length - 1)} ${chartHeight - margin.bottom} Z`;
        return d;
    }, [points]);

    /* ⏳ Loading state */
    if (loading) {
        return (
            <View style={divs.nightLoading}>
                <ActivityIndicator color={colors.tint} />
                <Text style={typography.nightLoadingText}>
                    Loading night pattern…
                </Text>
            </View>
        );
    }

    /* 💤 Empty night */
    if (!points.length) {
        return (
            <Text style={divs.nightEmpty}>
                No night data available yet
            </Text>
        );
    }

    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
                    style={{ flex: 1 }}
                    contentContainerStyle={divs.nightScrollBody}>
            <View style={divs.nightGraphContainer}>
                <Svg width={chartWidth} height={chartHeight}>
                    <Defs>
                        <LinearGradient
                            id="sleepGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <Stop
                                offset="0%"
                                stopColor={colors.asleepColor}
                                stopOpacity={0.7}
                            />
                            <Stop
                                offset="100%"
                                stopColor={colors.asleepColor}
                                stopOpacity={0.15}
                            />
                        </LinearGradient>
                    </Defs>

                    {/* Sleep area */}
                    <Path d={areaPath} fill="url(#sleepGradient)" />

                    {/* Events */}
                    {events.map((e, i) => {
                        const idx = points.findIndex(p => p.time === e.time);
                        if (idx < 0) return null;

                        return (
                            <Line
                                key={`${e.type}-${e.time}-${i}`}
                                x1={x(idx)}
                                x2={x(idx)}
                                y1={margin.top}
                                y2={chartHeight - margin.bottom}
                                stroke={
                                    e.type === 'pickup'
                                        ? colors.pickupColor
                                        : colors.awakeColor
                                }
                                strokeWidth={2}
                                strokeDasharray={
                                    e.type === 'pickup' ? '4,4' : undefined
                                }
                            />
                        );
                    })}
                </Svg>

                <Text style={typography.nightLabel}>
                    Night sleep pattern
                </Text>
            </View>
        </ScrollView>
    );
}
