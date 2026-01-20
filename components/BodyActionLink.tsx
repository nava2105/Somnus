/**
 * Body-level action link with icon
 * Somnus-adapted, theme-aware, responsive
 */

import React, { useCallback, useMemo } from 'react';
import {
    Pressable,
    StyleSheet,
    View,
    ViewStyle,
    useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { Text } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import {divs, typography} from "@/styles";

// Design reference values
const BASE_FONT_SIZE = 16;
const BASE_ICON_SIZE = 22;
const BASE_ICON_MARGIN = 8;

const HORIZONTAL_PADDING = 10;
const VERTICAL_MARGIN = 5;
const BOTTOM_PADDING = 20;
const PRESSED_OPACITY = 0.5;

interface BodyActionLinkProps {
    href: string;
    label: string;
    iconName: React.ComponentProps<typeof FontAwesome>['name'];
    position?: 'left' | 'right';
    style?: ViewStyle;
}

export default function BodyActionLink({
                                           href,
                                           label,
                                           iconName,
                                           position = 'right',
                                           style,
                                       }: BodyActionLinkProps) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];
    const router = useRouter();
    const { width } = useWindowDimensions();

    // Simple responsive scaling
    const scale = Math.min(width / 375, 1.15);

    const sizes = useMemo(
        () => ({
            fontSize: BASE_FONT_SIZE * scale,
            iconSize: BASE_ICON_SIZE * scale,
            iconMargin: BASE_ICON_MARGIN * scale,
        }),
        [scale]
    );

    const handlePress = useCallback(() => {
        router.push(href as any);
    }, [href, router]);

    const alignmentStyle =
        position === 'left' ? divs.leftAlign : divs.rightAlign;

    return (
        <View style={[styles.wrapper, alignmentStyle, style]}>
            <Pressable
                onPress={handlePress}
                style={({ pressed }) => [
                    styles.container,
                    { opacity: pressed ? PRESSED_OPACITY : 1 },
                ]}
                accessibilityRole="button"
                accessibilityLabel={label}
                accessibilityHint={`Navigate to ${href}`}
            >
                <Text
                    style={[
                        typography.muted, typography.buttonText,
                        {
                            color: colors.text,
                            fontSize: sizes.fontSize,
                            marginRight: sizes.iconMargin,
                        },
                    ]}
                >
                    {label}
                </Text>

                <FontAwesome
                    name={iconName}
                    size={sizes.iconSize}
                    color={colors.text}
                    style={typography.muted}
                />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        paddingHorizontal: HORIZONTAL_PADDING,
        marginVertical: VERTICAL_MARGIN,
    },

    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: BOTTOM_PADDING,
    },
});
