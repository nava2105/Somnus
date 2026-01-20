import { api } from './client';

export type SleepSessionPayload = {
    user_id: string;
    startTime: number;
    endTime: number;
    duration: number;
    audioData: any[];
    motionData: any[];
    lightData: any[];
    summary: Record<string, any>;
};

export async function sendSleepSession(
    payload: SleepSessionPayload
) {
    const { data } = await api.post('/api/sleep/session', payload);
    return data;
}
