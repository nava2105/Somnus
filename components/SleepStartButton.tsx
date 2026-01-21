import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

import {
    startMotionSensor,
    stopMotionSensor,
} from '@/sensors/MotionSensor';
import {
    startAudioSensor,
    stopAudioSensor,
} from '@/sensors/AudioSensor';

import { sleepRecordingService } from '@/services/SleepRecordingService';
import { bumpRefreshToken } from '@/storage/appStorage';

type SleepStartButtonProps = {
    /** Diameter of the button in pixels */
    size?: number;
};

const PRESSED_SCALE = 0.95;

export default function SleepStartButton({
                                             size = 96,
                                         }: SleepStartButtonProps) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    const [isRecording, setIsRecording] = useState(false);

    useEffect(() => {
        setIsRecording(
            sleepRecordingService.getRecordingState().isRecording
        );
    }, []);

    const handlePress = useCallback(async () => {
        if (isRecording) {
            stopMotionSensor();
            await stopAudioSensor();
            await sleepRecordingService.stopSession();
            await bumpRefreshToken();
            setIsRecording(false);
        } else {
            sleepRecordingService.startSession();

            startMotionSensor((event) =>
                sleepRecordingService.recordMotion(event)
            );

            await startAudioSensor((event) =>
                sleepRecordingService.recordAudio(event)
            );

            setIsRecording(true);
        }
    }, [isRecording]);

    const bedIconSize = size * 0.2;

    return (
        <View style={styles.container}>
            <Pressable
                onPress={handlePress}
                style={({ pressed }) => [
                    {
                        width: size,
                        height: size,

                        alignItems: 'center',
                        justifyContent: 'center',

                        transform: [{ scale: pressed ? PRESSED_SCALE : 1 }],
                    },
                ]}
            >
                {/* Main play / stop icon */}
                <FontAwesome5
                    name={isRecording ? 'stop' : 'play'}
                    size={size * 0.5}
                    color={isRecording ? colors.tint2 : colors.tint}
                    solid
                />

                {/* Bed overlay icon */}
                <FontAwesome5
                    name="bed"
                    size={bedIconSize}
                    color={colors.background}
                    solid
                    style={[
                        styles.bedIcon,
                        {
                            transform: [
                                { translateX: -(bedIconSize / 2) + (isRecording ? -(size * 0.01) : -(size * 0.06)) },
                                { translateY: -(bedIconSize / 2) },
                            ],
                        },
                    ]}
                />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    bedIcon: {
        position: 'absolute',
        left: '50%',
        top: '50%',
        opacity: 0.95,
    },
});
