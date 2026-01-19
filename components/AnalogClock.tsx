/**
 * Interactive analog clock for time selection
 * Responsive + Themed
 */

import React, { useState, useMemo, useCallback } from 'react';
import { Pressable, useWindowDimensions } from 'react-native';
import { View, Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { divs, typography } from "@/styles";

interface Props {
    onTimeChange?: (hour: number, minute: number, isPM: boolean) => void;
    onNext?: () => void;
    initialHour?: number;
    initialMinute?: number;
    initialIsPM?: boolean;
}

type SelectionMode = 'hour' | 'minute';

export default function AnalogClock({
                                        onTimeChange,
                                        onNext,
                                        initialHour = 12,
                                        initialMinute = 0,
                                        initialIsPM = true,
                                    }: Props) {
    const { width } = useWindowDimensions();
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    const [selectionMode, setSelectionMode] = useState<SelectionMode>('hour');
    const [hour, setHour] = useState(initialHour);
    const [minute, setMinute] = useState(initialMinute);
    const [isPM, setIsPM] = useState(initialIsPM);

    /* ───────────────────────── RESPONSIVE METRICS ───────────────────────── */

    const clockSize = Math.min(width * 0.8, 320);
    const radius = clockSize / 2;

    const numberSize = radius * 0.18;
    const numberRadius = radius * 0.82;


    const hourHandLength = radius * 0.5;
    const minuteHandLength = radius * 0.7;

    /* ───────────────────────── ANGLES ───────────────────────── */

    const hourAngle = (hour % 12) * 30;
    const minuteAngle = minute * 6;

    const numbers = selectionMode === 'hour'
        ? [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
        : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

    /* ───────────────────────── HANDLERS ───────────────────────── */

    const handleNumberPress = useCallback((value: number) => {
        if (selectionMode === 'hour') {
            setHour(value === 0 ? 12 : value);
            onTimeChange?.(value === 0 ? 12 : value, minute, isPM);
        } else {
            setMinute(value);
            onTimeChange?.(hour, value, isPM);
        }
    }, [selectionMode, hour, minute, isPM, onTimeChange]);

    const toggleAmPm = () => {
        setIsPM(!isPM);
        onTimeChange?.(hour, minute, !isPM);
    };

    /* ───────────────────────── UI ───────────────────────── */

    return (
        <View style={divs.centerItems}>
            {/* Time Display */}
            <View style={divs.timeRow}>
                {/* Hour */}
                <Pressable onPress={() => setSelectionMode('hour')}>
                    <View
                        style={[
                            divs.digitalBox,
                            selectionMode === 'hour' && {
                                backgroundColor: colors.tint,
                            },
                        ]}
                    >
                        <Text
                            style={[
                                typography.timeText,
                                selectionMode === 'hour' && {
                                    color: colors.background,
                                    fontWeight: '700',
                                },
                            ]}
                        >
                            {String(hour).padStart(2, '0')}
                        </Text>
                    </View>
                </Pressable>

                <Text style={typography.timeText}>:</Text>

                {/* Minute */}
                <Pressable onPress={() => setSelectionMode('minute')}>
                    <View
                        style={[
                            divs.digitalBox,
                            selectionMode === 'minute' && {
                                backgroundColor: colors.tint,
                            },
                        ]}
                    >
                        <Text
                            style={[
                                typography.timeText,
                                selectionMode === 'minute' && {
                                    color: colors.background,
                                    fontWeight: '700',
                                },
                            ]}
                        >
                            {String(minute).padStart(2, '0')}
                        </Text>
                    </View>
                </Pressable>

                {/* AM / PM */}
                <Pressable onPress={toggleAmPm}>
                    <Text style={typography.ampm}>{isPM ? 'PM' : 'AM'}</Text>
                </Pressable>
            </View>

            <Text style={divs.modeLabel}>
                {selectionMode === 'hour' ? 'Select Hour' : 'Select Minute'}
            </Text>

            {/* Clock */}
            <View
                style={[
                    divs.clock,
                    {
                        width: clockSize,
                        height: clockSize,
                        borderRadius: radius,
                        backgroundColor: colors.cardBackground,
                    },
                ]}
            >
                {/* Numbers */}
                {numbers.map((num, index) => {
                    const angle = (index * 30 * Math.PI) / 180;
                    const x = radius + Math.cos(angle - Math.PI / 2) * numberRadius;
                    const y = radius + Math.sin(angle - Math.PI / 2) * numberRadius;

                    const selected =
                        selectionMode === 'hour'
                            ? hour === (num === 0 ? 12 : num)
                            : minute === num;

                    return (
                        <Pressable
                            key={num}
                            onPress={() => handleNumberPress(num)}
                            style={{
                                position: 'absolute',
                                left: x - numberSize / 2,
                                top: y - numberSize / 2,
                                width: numberSize,
                                height: numberSize,
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <Text style={{ color: selected ? colors.tint : colors.text, fontWeight: '700' }}>
                                {selectionMode === 'hour'
                                    ? num === 0 ? '12' : num
                                    : String(num).padStart(2, '0')}
                            </Text>
                        </Pressable>
                    );
                })}

                {/* Clock Hand */}
                <View
                    style={{
                        position: 'absolute',
                        width: 4,
                        height: selectionMode === 'hour' ? hourHandLength : minuteHandLength,
                        backgroundColor: colors.tint,
                        left: radius - 2,
                        top: radius - (selectionMode === 'hour' ? hourHandLength : minuteHandLength),
                        borderRadius: 2,
                        transform: [
                            { translateY: (selectionMode === 'hour' ? hourHandLength : minuteHandLength) / 2 },
                            { rotate: `${selectionMode === 'hour' ? hourAngle : minuteAngle}deg` },
                            { translateY: -(selectionMode === 'hour' ? hourHandLength : minuteHandLength) / 2 },
                        ],
                    }}
                />

                {/* Center Dot */}
                <View
                    style={{
                        position: 'absolute',
                        width: 12,
                        height: 12,
                        borderRadius: 6,
                        backgroundColor: colors.tint,
                    }}
                />
            </View>

        </View>
    );
}
