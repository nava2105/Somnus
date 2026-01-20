/**
 * Consistent tab bar icons (Somnus)
 * Theme-aware and responsive
 */

import React, { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

interface Props {
    name: React.ComponentProps<typeof FontAwesome>['name'];
    color: string;
    focused?: boolean;
}

const BASE_ICON_SIZE = 26;
const BASE_MARGIN_BOTTOM = -3;

export default function TabBarIcon({ name, color }: Props) {
    const { width } = useWindowDimensions();

    // Simple, stable scaling
    const scale = Math.min(width / 375, 1.2);

    const iconSize = useMemo(
        () => BASE_ICON_SIZE * scale,
        [scale]
    );

    const marginBottom = useMemo(
        () => BASE_MARGIN_BOTTOM * scale,
        [scale]
    );

    return (
        <FontAwesome
            name={name}
            size={iconSize}
            color={color}
            style={{ marginBottom }}
        />
    );
}
