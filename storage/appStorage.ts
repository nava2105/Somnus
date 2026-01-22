import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const KEYS = {
    HAS_SEEN_WELCOME: 'has_seen_welcome',
    USER: 'user',
    PROFILE: 'profile',
};

/* ───────────────────────── WELCOME ───────────────────────── */

export const setHasSeenWelcome = async () => {
    await AsyncStorage.setItem(KEYS.HAS_SEEN_WELCOME, 'true');
};

export const hasSeenWelcome = async (): Promise<boolean> => {
    const value = await AsyncStorage.getItem(KEYS.HAS_SEEN_WELCOME);
    return value === 'true';
};

/* ───────────────────────── USER AUTH ───────────────────────── */

export type StoredUser = {
    user_id?: string;
    email: string;
    user_name: string;
};

export const saveUser = async (user: StoredUser) => {
    await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
};

export const getUser = async (): Promise<StoredUser | null> => {
    const data = await AsyncStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : null;
};

/* ───────────────────────── PROFILE ───────────────────────── */

export type StoredProfile = {
    birth_date: string;
    age: number;
    profile_picture: string;
};

export const saveProfile = async (profile: StoredProfile) => {
    await AsyncStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
};

export const getProfile = async (): Promise<StoredProfile | null> => {
    const data = await AsyncStorage.getItem(KEYS.PROFILE);
    return data ? JSON.parse(data) : null;
};

/* ───────────────────────── SLEEP TIMES ───────────────────────── */

export type StoredSleepTimes = {
    sleep_time: {
        hour: number;
        minute: number;
    };
    wake_time: {
        hour: number;
        minute: number;
    };
};

const SLEEP_TIMES_KEY = 'sleep_times';

export const setSleepTimes = async (times: StoredSleepTimes) => {
    await AsyncStorage.setItem(SLEEP_TIMES_KEY, JSON.stringify(times));
};

export const getSleepTimes = async (): Promise<StoredSleepTimes | null> => {
    const data = await AsyncStorage.getItem(SLEEP_TIMES_KEY);
    return data ? JSON.parse(data) : null;
};

/* ───────────────────────── RECOMMENDATIONS ───────────────────────── */

const PINNED_KEY = 'PINNED_RECOMMENDATIONS';

export async function savePinnedRecommendations(recs: any[]) {
    await AsyncStorage.setItem(PINNED_KEY, JSON.stringify(recs));
}

export async function getPinnedRecommendations(): Promise<any[]> {
    const raw = await AsyncStorage.getItem(PINNED_KEY);
    return raw ? JSON.parse(raw) : [];
}

export async function clearPinnedRecommendations() {
    await AsyncStorage.removeItem(PINNED_KEY);
}

/* ───────────────────────── LOGS ───────────────────────── */

export const printAppStorage = async (tag: string) => {
    const keys = await AsyncStorage.getAllKeys();
    const stores = await AsyncStorage.multiGet(keys);

    console.log(`\n📦 ASYNC STORAGE DUMP — ${tag}`);
    stores.forEach(([key, value]) => {
        try {
            console.log(`• ${key}:`, value ? JSON.parse(value) : value);
        } catch {
            console.log(`• ${key}:`, value);
        }
    });
    console.log('────────────────────────────\n');
};

/* ───────────────────────── REFRESH ───────────────────────── */

const REFRESH_KEY = 'refresh_token';

export async function bumpRefreshToken() {
    const value = Date.now().toString();
    await AsyncStorage.setItem(REFRESH_KEY, value);
}

export async function getRefreshToken() {
    return AsyncStorage.getItem(REFRESH_KEY);
}

export function useRefreshToken() {
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        let mounted = true;

        const load = async () => {
            const value = await AsyncStorage.getItem(REFRESH_KEY);
            if (mounted) setToken(value);
        };

        load();

        const interval = setInterval(load, 500); // lightweight polling

        return () => {
            mounted = false;
            clearInterval(interval);
        };
    }, []);

    return token;
}

/* ───────────────────────── DELETE ALL ───────────────────────── */

export const clearStorage = async () => {
    try {
        await AsyncStorage.clear();
    } catch (err) {
        console.error('Failed to clear AsyncStorage', err);
    }
};