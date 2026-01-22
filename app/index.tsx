// app/index.tsx
import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import {getProfile, getSleepTimes, getUser, hasSeenWelcome} from '@/storage/appStorage';

export default function Index() {
    const [route, setRoute] = useState<string | null>(null);

    useEffect(() => {
        const bootstrap = async () => {
            const welcomed = await hasSeenWelcome();
            const user = await getUser();
            const profile = await getProfile();
            const sleepTimes = await getSleepTimes();

            if (!welcomed) {
                setRoute('/(onboarding)');
            } else if (!user?.user_id) {
                setRoute('/(onboarding)/auth');
            } else if (!profile?.age) {
                setRoute('/(onboarding)/profile');
            } else if (!sleepTimes?.sleep_time) {
                setRoute('/(onboarding)/times)');
                return;
            } else {
                setRoute('/(tabs)');
                return;
            }
        };

        bootstrap();
    }, []);

    // Avoid rendering anything until decision is made
    if (!route) return null;

    // @ts-ignore
    return <Redirect href={route} />;
}
