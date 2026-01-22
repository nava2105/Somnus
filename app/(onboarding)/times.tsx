import { router, useLocalSearchParams } from 'expo-router';
import { View, Text } from '@/components/Themed';
import AnalogClock from '@/components/AnalogClock';
import { useState } from 'react';
import { getUser, setSleepTimes } from '@/storage/appStorage';
import { saveSleepTimesApi } from '@/api/sleep';
import {ThemedButton} from "@/components/ThemedButton";
import {divs, spaces, typography} from "@/styles";

type TimeValue = {
    hour: number;
    minute: number;
    isPM: boolean;
};

export default function TimesScreen() {
    const { from } = useLocalSearchParams<{ from?: string }>();

    const [step, setStep] = useState<1 | 2>(1);

    const [sleepTime, setSleepTime] = useState<TimeValue>({
        hour: 11,
        minute: 0,
        isPM: true,
    });

    const [wakeTime, setWakeTime] = useState<TimeValue>({
        hour: 7,
        minute: 0,
        isPM: false,
    });

    const to24Hour = (hour: number, isPM: boolean) => {
        if (hour === 12) return isPM ? 12 : 0;
        return isPM ? hour + 12 : hour;
    };


    /* ───────────────────────── HANDLERS ───────────────────────── */

    const handleNextStep = () => {
        if (step === 1) {
            setStep(2);
        } else {
            handleFinish();
        }
    };

    const handleFinish = async () => {
        const user = await getUser();
        if (!user) return;

        const to24Hour = (hour: number, isPM: boolean): number => {
            if (hour === 12) return isPM ? 12 : 0;
            return isPM ? hour + 12 : hour;
        };

        const formatTime = (hour: number, minute: number) =>
            `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

        const sleepHour24 = to24Hour(sleepTime.hour, sleepTime.isPM);
        const wakeHour24 = to24Hour(wakeTime.hour, wakeTime.isPM);

        /* ───────────── API payload (backend expects strings) ───────────── */

        const payload = {
            user_id: user.user_id!,
            sleep_time: formatTime(sleepHour24, sleepTime.minute),
            wakeup_time: formatTime(wakeHour24, wakeTime.minute),
        };

        /* ───────────── LOCAL STORAGE payload (respect typos) ───────────── */

        const storagePayload = {
            sleep_time: {
                hour: sleepHour24,
                minute: sleepTime.minute,
            },
            wake_time: {
                hour: wakeHour24,
                minute: wakeTime.minute,
            },
        };

        await setSleepTimes(storagePayload);
        await saveSleepTimesApi(payload);

        if (from === 'settings') {
            router.back();
        } else {
            router.replace('/(tabs)');
        }
    };


    /* ───────────────────────── UI ───────────────────────── */

    return (
        <View style={[divs.container, divs.centerItems]}>
            <Text style={[typography.title, spaces.spaceMd]}>Sleep Schedule</Text>

            <Text style={[typography.body, spaces.spaceLg]}>
                {step === 1 ? 'When do you usually go to sleep?' : 'When do you usually wake up?'}
            </Text>

            <View style={spaces.spaceXl}>
                <AnalogClock
                    initialHour={step === 1 ? sleepTime.hour : wakeTime.hour}
                    initialMinute={step === 1 ? sleepTime.minute : wakeTime.minute}
                    initialIsPM={step === 1 ? sleepTime.isPM : wakeTime.isPM}
                    onTimeChange={(h, m, pm) => {
                        step === 1
                            ? setSleepTime({ hour: h, minute: m, isPM: pm })
                            : setWakeTime({ hour: h, minute: m, isPM: pm });
                    }}
                />
            </View>

            <ThemedButton
                title={step === 1 ? 'Next' : from === 'settings' ? 'Save' : 'Continue'}
                onPress={handleNextStep}
            />

        </View>
    );
}
