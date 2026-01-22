import React, { useEffect, useState, useRef } from 'react';
import {
    View,
    Text,
    ScrollView,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

import SongCard from '@/components/SongCard';
import MusicPlayer from '@/components/MusicPlayer';

import { getRandomSongs, getSongRecommendations } from '@/api/music';
import { musicPlaybackService } from '@/services/MusicPlaybackService';
import {spaces, typography} from "@/styles";

export default function MusicRecommendationsScreen() {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    const [randomSongs, setRandomSongs] = useState<any[]>([]);
    const [playlist, setPlaylist] = useState<any[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [playerHeight, setPlayerHeight] = useState(0);

    const playlistRef = useRef<any[]>([]);
    const currentIndexRef = useRef(0);

    useEffect(() => {
        playlistRef.current = playlist;
    }, [playlist]);

    useEffect(() => {
        currentIndexRef.current = currentIndex;
    }, [currentIndex]);

    useEffect(() => {
        musicPlaybackService.initialize();

        musicPlaybackService.setStatusCallback((status) => {
            setIsPlaying(status.isPlaying);
            setIsLoading(status.isLoading);
        });

        musicPlaybackService.setOnTrackEndCallback(handleNext);
        loadRandomSongs();

        return () => {
            musicPlaybackService.stop();
        };
    }, []);

    async function loadRandomSongs() {
        setIsLoading(true);
        const songs = await getRandomSongs();
        setRandomSongs(songs);
        setIsLoading(false);
    }

    async function playSong(song: any, index: number) {
        setIsLoading(true);

        if (playlist.length === 0) {
            const recs = await getSongRecommendations(song.title);
            const list = [song, ...recs.filter((r: any) => r.title !== song.title)];
            setPlaylist(list);
            setCurrentIndex(0);
            await musicPlaybackService.loadAndPlay(song.mp3_url);
        } else {
            setCurrentIndex(index);
            await musicPlaybackService.loadAndPlay(song.mp3_url);
        }

        setIsLoading(false);
    }

    async function handleNext() {
        const list = playlistRef.current;
        const index = currentIndexRef.current;
        const nextIndex = index + 1;

        if (nextIndex < list.length) {
            currentIndexRef.current = nextIndex;
            setCurrentIndex(nextIndex);
            await musicPlaybackService.loadAndPlay(list[nextIndex].mp3_url);
            return;
        }

        await musicPlaybackService.stop();
    }

    async function handlePrevious() {
        if (currentIndex === 0) return;
        const prevIndex = currentIndex - 1;
        setCurrentIndex(prevIndex);
        await musicPlaybackService.loadAndPlay(playlist[prevIndex].mp3_url);
    }

    const list = playlist.length > 0 ? playlist : randomSongs;

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                contentContainerStyle={[
                    styles.scroll,
                    { paddingBottom: playerHeight },
                ]}
                showsVerticalScrollIndicator={false}
            >
                <Text style={typography.titleL}>
                    Music Recommendations
                </Text>

                <Text style={[typography.subtitleL, { color: colors.secondaryText }]}>
                    {playlist.length === 0 ? 'Choose a song' : 'Recommended for you'}
                </Text>

                <Text style={[styles.subheader, { color: colors.secondaryText }]}>
                    {playlist.length === 0
                        ? 'Tap a track to generate personalized recommendations'
                        : 'Based on your selected music'}
                </Text>

                {list.map((song, index) => (
                    <SongCard
                        key={`${song.title}-${index}`}
                        title={song.title}
                        composer={song.composer}
                        isPlaying={isPlaying && currentIndex === index}
                        isCurrentSong={currentIndex === index}
                        onPress={() => playSong(song, index)}
                    />
                ))}

                {isLoading && (
                    <ActivityIndicator style={{ marginTop: 24 }} color={colors.tint} />
                )}
            </ScrollView>

            <MusicPlayer
                currentTrack={playlist[currentIndex]}
                isPlaying={isPlaying}
                onPlayPause={() =>
                    isPlaying
                        ? musicPlaybackService.pause()
                        : musicPlaybackService.play()
                }
                onNext={handleNext}
                onPrevious={handlePrevious}
                onClose={() => {
                    musicPlaybackService.stop();
                    setPlaylist([]);
                    setCurrentIndex(0);
                    setPlayerHeight(0)
                }}
                onHeightChange={setPlayerHeight}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scroll: {
        paddingHorizontal: 20,
        paddingTop: 24,
    },
    header: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 6,
    },
    subheader: {
        fontSize: 14,
        marginBottom: 20,
    },
});
