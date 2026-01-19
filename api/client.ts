import axios from 'axios';

export const api = axios.create({
    baseURL: 'http://192.168.100.93:8000',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});
