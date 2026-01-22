import React, { useState } from 'react';
import {
    StyleSheet,
    Pressable,
    LayoutChangeEvent,
} from 'react-native';
import { View, Text } from '@/components/Themed';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useWindowDimensions } from 'react-native';
import VinylRecord from './VinylRecord';
import {divs, spaces} from '@/styles';

interface Props {
    currentTrack: {
        title: string;
        composer: string;
    } | null;
    isPlaying: boolean;
    onPlayPause: () => void;
    onNext: () => void;
    onPrevious: () => void;
    onClose: () => void;
    onHeightChange: (h: number) => void;
}

export default function MusicPlayer({
                                        currentTrack,
                                        isPlaying,
                                        onPlayPause,
                                        onNext,
                                        onPrevious,
                                        onClose,
                                        onHeightChange,
                                    }: Props) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];
    const insets = useSafeAreaInsets();
    const { width } = useWindowDimensions();
    const [expanded, setExpanded] = useState(false);

    if (!currentTrack) return null;

    function onLayout(e: LayoutChangeEvent) {
        onHeightChange(e.nativeEvent.layout.height);
    }

    const miniVinylSize = width * 0.14;
    const fullVinylSize = width * 0.5;

    return (
        <View
            onLayout={onLayout}
            style={[
                styles.container,
                {
                    backgroundColor: colors.background,
                    paddingBottom: insets.bottom,
                }, spaces.spaceSm
            ]}
        >
            <Pressable style={styles.header} onPress={() => setExpanded(v => !v)}>
                <FontAwesome
                    name={expanded ? 'chevron-down' : 'chevron-up'}
                    size={18}
                    color={colors.secondaryText}
                />

                {!expanded && (
                    <>
                        <VinylRecord isPlaying={isPlaying} size={miniVinylSize} />
                        <View style={{ flex: 1 }}>
                            <Text numberOfLines={1} style={styles.title}>
                                {currentTrack.title}
                            </Text>
                            <Text numberOfLines={1} style={styles.subtitle}>
                                {currentTrack.composer}
                            </Text>
                        </View>
                    </>
                )}
            </Pressable>

            {expanded && (
                <>
                    <View style={divs.centerItems}>
                        <VinylRecord isPlaying={isPlaying} size={fullVinylSize} />
                    </View>

                    <View style={styles.info}>
                        <Text style={styles.title}>{currentTrack.title}</Text>
                        <Text style={styles.subtitle}>{currentTrack.composer}</Text>
                    </View>

                    <View style={[styles.controls, divs.center]}>
                        <Pressable onPress={onPrevious}>
                            <FontAwesome name="step-backward" size={26} color={colors.tint} />
                        </Pressable>

                        <Pressable onPress={onPlayPause} style={[styles.play, {backgroundColor: colors.tint}]}>
                            <FontAwesome
                                name={isPlaying ? 'pause' : 'play'}
                                size={26}
                                color={colors.background}
                            />
                        </Pressable>

                        <Pressable onPress={onNext}>
                            <FontAwesome name="step-forward" size={26} color={colors.tint} />
                        </Pressable>
                    </View>

                    <Pressable onPress={onClose} style={styles.close}>
                        <Text style={styles.subtitle}>Close</Text>
                    </Pressable>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        paddingTop: 12,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
    },
    subtitle: {
        fontSize: 13,
        opacity: 0.7,
    },
    info: {
        alignItems: 'center',
        marginTop: 18,
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 36,
        marginTop: 24,
    },
    play: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    close: {
        marginTop: 20,
        alignItems: 'center',
    },
});
