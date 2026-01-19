import { api } from './client';

export type LoginPayload = {
    email: string;
    password: string;
};

export type RegisterPayload = {
    email: string;
    user_name: string;
    password: string;
    confirm_password: string;
};

export const login = async (payload: LoginPayload) => {
    const { data } = await api.post('/auth/login', payload);
    return data; // { user_id, user_name }
};

export const register = async (payload: RegisterPayload) => {
    const { data } = await api.post('/auth/register', payload);
    return data; // { user_id, user_name }
};
