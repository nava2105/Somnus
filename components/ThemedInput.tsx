/**
 * Theme-aware, responsive TextInput
 * Somnus design-system compatible
 */

import React from 'react';
import {
    TextInput as RNTextInput,
    TextInputProps,
    useWindowDimensions,
} from 'react-native';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { typography, divs } from '@/styles';

interface Props extends TextInputProps {}

export function ThemedInput({ style, ...props }: Props) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];
    const { width } = useWindowDimensions();

    const horizontalPadding = Math.min(width * 0.04, 16);
    const verticalPadding = 12;
    const borderRadius = 12;

    return (
        <RNTextInput
            style={[
                divs.input,
                typography.body,
                {
                    color: colors.text,
                    borderColor: colors.secondaryText,
                    paddingHorizontal: horizontalPadding,
                    paddingVertical: verticalPadding,
                    borderRadius,
                },
                style,
            ]}
            placeholderTextColor={colors.secondaryText}
            {...props}
        />
    );
}

