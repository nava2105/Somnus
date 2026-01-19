import { api } from './client';

export type ProfilePayload = {
    user_id: string;
    birth_date: string;
    age: number;
    profile_picture: string;
};

export const saveProfileData = async (payload: ProfilePayload) => {
    const { data } = await api.post('/api/user/profile-data', payload);
    return data;
};
