/**
 * Theme-aware, text-width button
 * Somnus design-system compatible
 */

import React from 'react';
import {
    Pressable,
    PressableProps,
    View,
    useWindowDimensions,
} from 'react-native';
import { Text } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { divs, typography, spaces } from '@/styles';

interface Props extends PressableProps {
    title: string;
}

export function ThemedButton({ title, style, ...props }: Props) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];
    const { width } = useWindowDimensions();

    const horizontalPadding = Math.min(width * 0.06, 24);
    const verticalPadding = 12;
    const borderRadius = 14;

    return (
        <Pressable accessibilityRole="button" accessibilityLabel={title} {...props}>
            {({ pressed }) => (
                <View
                    style={[
                        divs.button, spaces.spaceLg,
                        {
                            alignSelf: 'flex-start',
                            backgroundColor: colors.tint,
                            paddingHorizontal: horizontalPadding,
                            paddingVertical: verticalPadding,
                            borderRadius,
                            opacity: pressed ? 0.85 : 1,
                        },
                        style,
                    ]}
                >
                    <Text
                        style={[
                            typography.body,
                            typography.buttonText,
                            { color: colors.background },
                        ]}
                    >
                        {title}
                    </Text>
                </View>
            )}
        </Pressable>
    );
}
