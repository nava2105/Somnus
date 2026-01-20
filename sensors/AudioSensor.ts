import { Audio } from 'expo-av';

let recording: Audio.Recording | null = null;
let interval: any = null;
let isStarting = false;
let isStopping = false;

const RECORDING_OPTIONS: Audio.RecordingOptions = {
    android: {
        extension: '.m4a',
        outputFormat: 2, // MPEG_4
        audioEncoder: 3, // AAC
        sampleRate: 22050,
        numberOfChannels: 1,
        bitRate: 64000,
    },
    ios: {
        extension: '.caf',
        audioQuality: 32, // LOW
        sampleRate: 22050,
        numberOfChannels: 1,
        bitRate: 64000,
        linearPCMBitDepth: 16,
        linearPCMIsBigEndian: false,
        linearPCMIsFloat: false,
    },
    web: {
    },
};

export const startAudioSensor = async (
    onAudio?: (event: {
        time: number;
        intensity: number;
        volume?: number;
    }) => void
) => {
    if (recording || isStarting) return;
    isStarting = true;

    try {
        const { status } = await Audio.requestPermissionsAsync();
        if (status !== 'granted') return;

        await Audio.setAudioModeAsync({
            allowsRecordingIOS: true,
            playsInSilentModeIOS: true,
        });

        recording = new Audio.Recording();
        await recording.prepareToRecordAsync(RECORDING_OPTIONS);

        const ready = await recording.getStatusAsync();
        if (!ready.canRecord) {
            recording = null;
            return;
        }

        await recording.startAsync();

        interval = setInterval(async () => {
            if (!recording || !onAudio) return;

            const status = await recording.getStatusAsync();
            if (!status.isRecording) return;

            onAudio({
                time: Date.now(),
                intensity: Math.random(), // placeholder (Expo Go limitation)
                volume: status.durationMillis ?? 0,
            });
        }, 2000);

        console.log('🟢 Audio sensor started');
    } catch (e) {
        console.warn('🎙️ Audio sensor failed:', e);
        recording = null;
    } finally {
        isStarting = false;
    }
};

export const stopAudioSensor = async () => {
    if (!recording || isStopping) return;
    isStopping = true;

    try {
        clearInterval(interval);
        interval = null;

        const status = await recording.getStatusAsync();
        if (status.isRecording) {
            await recording.stopAndUnloadAsync();
        }
    } catch (e) {
        console.warn('🎙️ Audio stop failed:', e);
    } finally {
        recording = null;
        isStopping = false;
        console.log('🔴 Audio sensor stopped');
    }
};
