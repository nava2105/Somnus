import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { View, Text } from '@/components/Themed';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

interface Props {
    title: string;
    composer: string;
    isPlaying?: boolean;
    isCurrentSong?: boolean;
    onPress: () => void;
}

export default function SongCard({
                                     title,
                                     composer,
                                     isPlaying = false,
                                     isCurrentSong = false,
                                     onPress,
                                 }: Props) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    return (
        <Pressable
            onPress={onPress}
            style={[
                styles.container,
                {
                    backgroundColor: isCurrentSong
                        ? colors.tint + '22'
                        : colors.cardBackground,
                },
            ]}
        >

            <View style={{ flex: 1 }}>
                <Text
                    style={[styles.title, { color: colors.text, backgroundColor: isCurrentSong
                            ? colors.tint + '22'
                            : colors.cardBackground,  }]}
                    numberOfLines={1}

                >
                    {title}
                </Text>
                <Text
                    style={[styles.composer, { color: colors.secondaryText, backgroundColor: isCurrentSong
                            ? colors.tint + '22'
                            : colors.cardBackground, }]}
                    numberOfLines={1}
                >
                    {composer}
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 14,
        marginBottom: 10,
    },
    title: {
        fontSize: 15,
        fontWeight: '600',
    },
    composer: {
        fontSize: 13,
        paddingTop: 2,
    },
});
