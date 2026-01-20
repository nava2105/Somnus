/**
 * Row with icon and text for displaying sleep metrics
 * Somnus-adapted, theme-aware, responsive
 */

import React, { useMemo } from 'react';
import { View, StyleSheet, ViewStyle, useWindowDimensions } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Text } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import {divs, typography} from "@/styles";

// Base sizes (design reference)
const BASE_ICON_SIZE = 20;
const BASE_FONT_SIZE = 16;
const BASE_ICON_MARGIN = 10;
const BASE_ICON_WIDTH = 24;
const BOTTOM_MARGIN = 6;

interface Props {
    iconName: React.ComponentProps<typeof FontAwesome>['name'];
    text: string;
    color?: string;
    style?: ViewStyle;
}

export default function IconTextRow({
                                        iconName,
                                        text,
                                        color,
                                        style,
                                    }: Props) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];
    const { width } = useWindowDimensions();

    // Simple responsive scale based on screen width
    const scale = Math.min(width / 375, 1.15);

    const sizes = useMemo(
        () => ({
            iconSize: BASE_ICON_SIZE * scale,
            fontSize: BASE_FONT_SIZE * scale,
            iconMargin: BASE_ICON_MARGIN * scale,
            iconWidth: BASE_ICON_WIDTH * scale,
        }),
        [scale]
    );

    const resolvedColor = color ?? colors.tint;

    return (
        <View style={[styles.container, style]}>
            <FontAwesome
                name={iconName}
                size={sizes.iconSize}
                color={resolvedColor}
                style={[
                    divs.centerText,
                    {
                        marginRight: sizes.iconMargin,
                        width: sizes.iconWidth,
                    },
                ]}
            />
            <Text
                style={[
                    typography.buttonText,
                    {
                        color: resolvedColor,
                        fontSize: sizes.fontSize,
                    },
                ]}
            >
                {text}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginBottom: BOTTOM_MARGIN,
    }
});
