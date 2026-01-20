import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import {divs, typography} from "@/styles";

interface Props {
    score: number;
    label?: string;
}

export default function ScoreDisplay({ score, label = 'Sleep Score' }: Props) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];
    const { width } = useWindowDimensions();

    const scoreSize = Math.min(width * 0.18, 64);

    return (
        <View style={divs.score}>
            <Text
                style={[{
                    fontSize: scoreSize,
                    fontWeight: 'bold',
                    color: colors.text,
                }, typography.muted]}
            >
                {score}
            </Text>
            <Text
                style={{
                    fontSize: 14,
                    marginTop: 4,
                    opacity: 0.7,
                    color: colors.secondaryText,
                }}
            >
                {label}
            </Text>
        </View>
    );
}

