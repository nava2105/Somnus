import { Audio } from 'expo-av';

type StatusCallback = (status: {
    isPlaying: boolean;
    isLoading: boolean;
}) => void;

type TrackEndCallback = () => void;

class MusicPlaybackService {
    private sound: Audio.Sound | null = null;
    private statusCallback?: StatusCallback;
    private onTrackEndCallback?: TrackEndCallback;
    private isLoading = false;

    async initialize() {
        await Audio.setAudioModeAsync({
            staysActiveInBackground: true,
            playsInSilentModeIOS: true,
        });
    }

    setStatusCallback(cb: StatusCallback) {
        this.statusCallback = cb;
    }

    setOnTrackEndCallback(cb: TrackEndCallback) {
        this.onTrackEndCallback = cb;
    }

    private notifyStatus(isPlaying: boolean) {
        this.statusCallback?.({
            isPlaying,
            isLoading: this.isLoading,
        });
    }

    async loadAndPlay(uri: string) {
        try {
            this.isLoading = true;
            this.notifyStatus(false);

            // Stop & unload previous sound
            if (this.sound) {
                await this.sound.stopAsync();
                await this.sound.unloadAsync();
            }

            const { sound } = await Audio.Sound.createAsync(
                { uri },
                { shouldPlay: true },
                (status) => {
                    if (!status.isLoaded) return;

                    // 🔑 THIS IS THE AUTOPLAY TRIGGER
                    if (status.didJustFinish) {
                        this.onTrackEndCallback?.();
                    }

                    this.notifyStatus(status.isPlaying);
                }
            );

            this.sound = sound;
        } finally {
            this.isLoading = false;
        }
    }

    async play() {
        if (!this.sound) return;
        await this.sound.playAsync();
        this.notifyStatus(true);
    }

    async pause() {
        if (!this.sound) return;
        await this.sound.pauseAsync();
        this.notifyStatus(false);
    }

    async stop() {
        if (!this.sound) return;
        await this.sound.stopAsync();
        await this.sound.unloadAsync();
        this.sound = null;
        this.notifyStatus(false);
    }
}

export const musicPlaybackService = new MusicPlaybackService();
