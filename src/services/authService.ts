import api from './api';
import type { LoginResponse } from '../types/LoginResponse';
import type { LoginCredentials } from '../types/LoginCredentials';
import type { RegisterCreateCredentials } from '../types/RegisterCreateCredentials';
import type { RegisterJoinCredentials } from '../types/RegisterJoinCredentials';

export const authService = {
    login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
        const response = await api.post<LoginResponse>('/users/login', credentials);
        return response.data;
    },
    registerWithLeague: async (data: RegisterJoinCredentials) => {
        const response = await api.post('/users/register-with-league', data);
        return response.data;
    },

    registerAndCreateLeague: async (data: RegisterCreateCredentials) => {
        const response = await api.post('/users/register-and-create-league', data);
        return response.data;
    },
};
