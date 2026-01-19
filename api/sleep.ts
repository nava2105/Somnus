import { api } from './client';

export type SleepTimesPayload = {
    user_id: string;
    sleep_time: string;
    wakeup_time: string;
};

export const saveSleepTimesApi = async (payload: SleepTimesPayload) => {
    const { data } = await api.post('/api/user/sleep-times', payload);
    return data;
};
