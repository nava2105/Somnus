import React, { useMemo, useState } from 'react';
import { TouchableOpacity, useWindowDimensions } from 'react-native';
import { View, Text } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import {divs, typography} from "@/styles";

type MonthlyDayData = {
    date: string; // YYYY-MM-DD
    weekday: 'Sun' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';
    score: number;
};

const DAY_HEADERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];

export default function MonthlyGraph({ data }: { data: MonthlyDayData[] }) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];
    const { width } = useWindowDimensions();

    /** 🔁 Month / year state */
    const [current, setCurrent] = useState(() => {
        const base = data.length ? new Date(data[0].date) : new Date();
        return { year: base.getFullYear(), month: base.getMonth() };
    });

    const calendarWidth = Math.min(width - 32, 360);
    const cellSize = Math.floor(calendarWidth / 7);

    /** 🔍 Build lookup: date → score */
    const scoreByDate = useMemo(() => {
        const map: Record<string, number> = {};
        data.forEach(d => {
            map[d.date] = d.score;
        });
        return map;
    }, [data]);

    const { year, month } = current;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstWeekday = new Date(year, month, 1).getDay(); // 0 = Sun

    /** 📅 Build full calendar matrix */
    const rows = useMemo(() => {
        const matrix: {
            day: number;
            date: string;
            score?: number;
        }[][] = [];

        let row = new Array(7).fill(null);
        let col = firstWeekday;

        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

            row[col] = {
                day,
                date: dateStr,
                score: scoreByDate[dateStr],
            };

            col++;

            if (col === 7) {
                matrix.push(row);
                row = new Array(7).fill(null);
                col = 0;
            }
        }

        if (row.some(Boolean)) {
            matrix.push(row);
        }

        return matrix;
    }, [year, month, daysInMonth, firstWeekday, scoreByDate]);

    /** 🎨 Score → color */
    const colorForScore = (score?: number) => {
        if (score === undefined) return colors.cardBackground;
        if (score >= 80) return colors.asleepColor;
        if (score >= 60) return colors.awakeColor;
        return colors.pickupColor;
    };

    /** ⬅️➡️ Navigation */
    const goPrevMonth = () => {
        setCurrent(c =>
            c.month === 0
                ? { year: c.year - 1, month: 11 }
                : { year: c.year, month: c.month - 1 }
        );
    };

    const goNextMonth = () => {
        setCurrent(c =>
            c.month === 11
                ? { year: c.year + 1, month: 0 }
                : { year: c.year, month: c.month + 1 }
        );
    };

    return (
        <View>
            {/* Header */}
            <View style={divs.monthHeader}>
                <TouchableOpacity onPress={goPrevMonth}>
                    <FontAwesome name="chevron-left" size={20} color={colors.text} />
                </TouchableOpacity>

                <Text style={typography.monthText}>
                    {MONTH_NAMES[month]} {year}
                </Text>

                <TouchableOpacity onPress={goNextMonth}>
                    <FontAwesome name="chevron-right" size={20} color={colors.text} />
                </TouchableOpacity>
            </View>

            {/* Weekday labels */}
            <View style={divs.monthHeaderRow}>
                {DAY_HEADERS.map((d, i) => (
                    <Text
                        key={i}
                        style={[divs.monthHeaderText, { width: cellSize }]}
                    >
                        {d}
                    </Text>
                ))}
            </View>

            {/* Calendar grid */}
            {rows.map((row, r) => (
                <View key={r} style={divs.monthRow}>
                    {row.map((cell, c) => (
                        <View
                            key={c}
                            style={[
                                divs.monthCell,
                                {
                                    width: cellSize,
                                    height: cellSize,
                                    backgroundColor: colorForScore(cell?.score),
                                },
                            ]}
                        >
                            {cell && (
                                <>
                                    <Text
                                        style={{
                                            color:
                                                cell.score !== undefined
                                                    ? colors.background
                                                    : colors.text,
                                            fontWeight: '600',
                                        }}
                                    >
                                        {cell.day}
                                    </Text>

                                    {cell.score !== undefined && (
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                color: colors.background,
                                                marginTop: 2,
                                            }}
                                        >
                                            {cell.score}
                                        </Text>
                                    )}
                                </>
                            )}
                        </View>
                    ))}
                </View>
            ))}
        </View>
    );
}
