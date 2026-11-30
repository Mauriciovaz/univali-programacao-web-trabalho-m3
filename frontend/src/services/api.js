import axios from 'axios';
import { useRouter } from 'vue-router';
import { Notify } from 'notiflix/build/notiflix-notify-aio';

const router = useRouter();

const URL = 'http://localhost:3333/api/';

const api = axios.create({
    baseURL: URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    }
});

api.interceptors.request.use(
    (config) => {
        const LS = localStorage.getItem('@vendas');
        const token = LS ? JSON.parse(LS).token : null;

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const LS = localStorage.getItem('@vendas');
        const token = LS ? !!JSON.parse(LS).token : undefined;

        if (error.response?.status === 401 && !!token) {
            localStorage.removeItem('@vendas');
            window.location.href = '/login';
            Notify.failure('Sessão expirada');
        }
        return Promise.reject(error);
    }
);

export { api };