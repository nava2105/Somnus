import React, { useEffect, useRef } from 'react';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { Animated, StyleSheet, View, Easing } from 'react-native';

interface Props {
    isPlaying: boolean;
    size?: number;
}

export default function VinylRecord({ isPlaying, size = 220 }: Props) {
    const rotation = useRef(new Animated.Value(0)).current;
    const animation = useRef<Animated.CompositeAnimation | null>(null);

    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    useEffect(() => {
        if (isPlaying) {
            rotation.setValue(0);
            animation.current = Animated.loop(
                Animated.timing(rotation, {
                    toValue: 1,
                    duration: 8000,
                    easing: Easing.linear,
                    useNativeDriver: true,
                })
            );
            animation.current.start();
        } else {
            animation.current?.stop();
        }

        return () => animation.current?.stop();
    }, [isPlaying]);

    const rotate = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <Animated.View
            style={[
                styles.wrapper,
                { width: size, height: size, transform: [{ rotate }] },
            ]}
        >
            <View
                style={[
                    styles.vinylMask,
                    { width: size, height: size, borderRadius: size / 2 },
                ]}
            >
                <View style={[styles.vinylBase, { backgroundColor: colors.vinylBase }]} />

                {[...Array(6)].map((_, i) => {
                    const ringSize = size - i * 26;
                    return (
                        <View
                            key={i}
                            style={[
                                styles.groove,
                                {
                                    width: ringSize,
                                    height: ringSize,
                                    borderRadius: ringSize / 2,
                                    borderColor: colors.vinyGroove,
                                },
                            ]}
                        />
                    );
                })}

                <View style={[styles.shine, { backgroundColor: colors.vinylShine }]} />

                <View
                    style={[
                        styles.label,
                        {
                            width: size * 0.45,
                            height: size * 0.45,
                            borderRadius: size * 0.225,
                            backgroundColor: colors.tint2,
                        },
                    ]}
                >
                    <View
                        style={[
                            styles.hole,
                            {
                                width: size * 0.1,
                                height: size * 0.1,
                                borderRadius: size * 0.05,
                            },
                        ]}
                    />
                </View>
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    vinylMask: {
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
    },
    vinylBase: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 999,
    },
    groove: {
        position: 'absolute',
        borderWidth: 1,
    },
    shine: {
        position: 'absolute',
        width: '140%',
        height: '35%',
        transform: [{ rotate: '-25deg' }],
    },
    label: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    hole: {
        backgroundColor: '#fff',
    },
});
