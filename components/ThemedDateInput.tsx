import { useMemo } from 'react';
import { ScrollView, Pressable } from 'react-native';
import { View, Text } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { typography, divs } from '@/styles';

interface Props {
    value: string; // YYYY-MM-DD
    onChange: (value: string) => void;
    minYear?: number;
    maxYear?: number;
}

export function ThemedDateInput({
                                    value,
                                    onChange,
                                    minYear = 1900,
                                    maxYear = new Date().getFullYear(),
                                }: Props) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    const [year, month, day] = value
        ? value.split('-').map(Number)
        : [2000, 1, 1];

    const daysInMonth = new Date(year, month, 0).getDate();

    const years = useMemo(
        () => Array.from({ length: maxYear - minYear + 1 }, (_, i) => maxYear - i),
        [minYear, maxYear]
    );

    const months = Array.from({ length: 12 }, (_, i) => i + 1);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    const updateDate = (y = year, m = month, d = day) => {
        const mm = String(m).padStart(2, '0');
        const dd = String(d).padStart(2, '0');
        onChange(`${y}-${mm}-${dd}`);
    };

    const renderColumn = (
        items: number[],
        selected: number,
        onSelect: (v: number) => void
    ) => (
        <ScrollView
            style={{ maxHeight: 120 }}
            showsVerticalScrollIndicator={false}
        >
            {items.map((v) => (
                <Pressable key={v} onPress={() => onSelect(v)}>
                    <Text
                        style={[
                            typography.body,
                            divs.centerText,
                            {
                                paddingVertical: 6,
                                color: v === selected ? colors.tint : colors.text,
                                fontWeight: v === selected ? '600' : '400',
                            },
                        ]}
                    >
                        {v}
                    </Text>
                </Pressable>
            ))}
        </ScrollView>
    );

    return (
        <View
            style={[
                divs.row,
                {
                    borderWidth: 1,
                    borderRadius: 12,
                    borderColor: colors.secondaryText,
                    padding: 12,
                    justifyContent: 'space-between',
                },
            ]}
        >
            {/* Day */}
            {renderColumn(days, day, (d) => updateDate(year, month, d))}

            {/* Month */}
            {renderColumn(months, month, (m) => updateDate(year, m, day))}

            {/* Year */}
            {renderColumn(years, year, (y) => updateDate(y, month, day))}
        </View>
    );
}
