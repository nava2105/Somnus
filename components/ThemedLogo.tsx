/**
 * Theme-aware & responsive logo component
 * Somnus-compatible (no custom hooks)
 */

import React, { useMemo } from 'react';
import {
    Image,
    ImageProps,
    ImageStyle,
    useWindowDimensions,
} from 'react-native';
import { useColorScheme } from '@/components/useColorScheme';

interface Props extends Omit<ImageProps, 'source'> {
    lightSource: ImageProps['source'];
    darkSource: ImageProps['source'];
    /**
     * Logo width as percentage of screen width (0–1)
     * Default: 0.55 (55% of screen)
     */
    widthRatio?: number;
    /**
     * Aspect ratio (width / height)
     * Default matches typical logo proportions
     */
    aspectRatio?: number;
}

export function ThemedLogo({
                               lightSource,
                               darkSource,
                               widthRatio = 1,
                               aspectRatio = 1.5,
                               style,
                               ...imageProps
                           }: Props) {
    const theme = useColorScheme() ?? 'light';
    const { width } = useWindowDimensions();

    /* ───────────────────────── THEME ───────────────────────── */

    const source = useMemo(
        () => (theme === 'dark' ? darkSource : lightSource),
        [theme, lightSource, darkSource]
    );

    /* ───────────────────────── RESPONSIVE SIZE ───────────────────────── */

    const logoWidth = Math.min(width * widthRatio, 280);
    const logoHeight = logoWidth / aspectRatio;

    const imageStyle = useMemo<ImageStyle>(
        () => ({
            width: logoWidth,
            height: logoHeight,
            resizeMode: 'contain',
        }),
        [logoWidth, logoHeight]
    );

    return (
        <Image
            source={source}
            style={[imageStyle, style]}
            accessibilityRole="image"
            accessibilityLabel="Somnus logo"
            {...imageProps}
        />
    );
}
