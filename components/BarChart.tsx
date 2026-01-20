/**
 * Stacked bar chart for weekly sleep data (Somnus)
 * Responsive + theme-aware
 */

import React, { useMemo } from 'react';
import { View, StyleSheet, ViewStyle, useWindowDimensions } from 'react-native';
import Svg, { Rect, Text as SvgText, Line, G } from 'react-native-svg';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import {divs} from "@/styles";

export type DayData = {
    day: string;
    asleep: number;
    awake: number;
    pickups: number;
};

interface Props {
    data: DayData[];
    height?: number;
    style?: ViewStyle;
}

type SleepSection = 'asleep' | 'awake' | 'pickups';

const SECTIONS: SleepSection[] = ['asleep', 'awake', 'pickups'];
const BAR_WIDTH_RATIO = 0.65;
const Y_MAX_MULTIPLIER = 1.1;
const BAR_RADIUS = 4;
const AXIS_OPACITY = 0.3;

const MARGIN = { top: 10, right: 16, bottom: 32, left: 32 };

export default function BarChart({ data, height = 200, style }: Props) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];
    const { width } = useWindowDimensions();

    const chartWidth = Math.min(width - 32, 360);
    const innerWidth = chartWidth - MARGIN.left - MARGIN.right;
    const innerHeight = height - MARGIN.top - MARGIN.bottom;

    const maxTotal = Math.max(
        ...data.map((d) => d.asleep + d.awake + d.pickups),
        1
    );

    const yMax = maxTotal * Y_MAX_MULTIPLIER;
    const scaleY = (v: number) => (v / yMax) * innerHeight;

    const barSpacing = innerWidth / data.length;
    const barWidth = barSpacing * BAR_WIDTH_RATIO;

    const sectionColors: Record<SleepSection, string> = {
        asleep: colors.asleepColor,
        awake: colors.awakeColor,
        pickups: colors.pickupColor,
    };

    const bars = useMemo(
        () =>
            data.flatMap((day, index) => {
                const x =
                    MARGIN.left +
                    index * barSpacing +
                    (barSpacing - barWidth) / 2;

                let currentY = MARGIN.top + innerHeight;

                return SECTIONS.map((section) => {
                    const value = day[section];
                    const h = scaleY(value);
                    const y = currentY - h;
                    currentY = y;

                    return (
                        <Rect
                            key={`${day.day}-${section}`}
                            x={x}
                            y={y}
                            width={barWidth}
                            height={h}
                            rx={BAR_RADIUS}
                            ry={BAR_RADIUS}
                            fill={sectionColors[section]}
                        />
                    );
                });
            }),
        [data, barWidth, barSpacing, innerHeight]
    );

    return (
        <View style={[divs.centerItems, style]}>
            <Svg width={chartWidth} height={height}>
                {/* Axes */}
                <G>
                    <Line
                        x1={MARGIN.left}
                        y1={MARGIN.top}
                        x2={MARGIN.left}
                        y2={MARGIN.top + innerHeight}
                        stroke={colors.text}
                        opacity={AXIS_OPACITY}
                    />
                    <Line
                        x1={MARGIN.left}
                        y1={MARGIN.top + innerHeight}
                        x2={MARGIN.left + innerWidth}
                        y2={MARGIN.top + innerHeight}
                        stroke={colors.text}
                        opacity={AXIS_OPACITY}
                    />
                </G>

                {/* Bars */}
                {bars}

                {/* Day labels */}
                {data.map((d, i) => (
                    <SvgText
                        key={d.day}
                        x={
                            MARGIN.left +
                            i * barSpacing +
                            barSpacing / 2
                        }
                        y={height - 8}
                        fontSize={12}
                        fill={colors.secondaryText}
                        textAnchor="middle"
                    >
                        {d.day}
                    </SvgText>
                ))}
            </Svg>
        </View>
    );
}
