import type { League } from '../types/League';
import type { PlayerFormData } from '../types/AdminPlayer';
import type { AdminPlayer } from '../types/AdminPlayer';
import type { Team } from '../types/Team';
import type { User } from '../types/User';
import api from './api';
import type { PlayerDailyStat } from '../types/PlayerDailyStat';

export const adminService = {
    getAllUsers: async (): Promise<User[]> => {
        const response = await api.get<User[]>('/users');
        return response.data;
    },

    deleteUser: async (id: number): Promise<void> => {
        await api.delete(`/users/${id}`);
    },

    getAllLeagues: async (): Promise<League[]> => {
        const response = await api.get<League[]>('/leagues');
        return response.data;
    },
    deleteLeague: async (id: number): Promise<void> => {
        await api.delete(`/leagues/${id}`);
    },

    getAllTeams: async (): Promise<Team[]> => {
        const response = await api.get<Team[]>('/teams');
        return response.data;
    },
    deleteTeam: async (id: number): Promise<void> => {
        await api.delete(`/teams/${id}`);
    },
    resetAllTeams: async (): Promise<{ message: string }> => {
        const response = await api.put<{ message: string }>('/teams/reset');
        return response.data;
    },

    getAllPlayers: async (): Promise<AdminPlayer[]> => {
        const response = await api.get<AdminPlayer[]>('/players');
        return response.data;
    },
    deletePlayer: async (id: number): Promise<void> => {
        await api.delete(`/players/${id}`);
    },
    createPlayer: async (data: PlayerFormData): Promise<AdminPlayer> => {
        const response = await api.post<AdminPlayer>('/players', data);
        return response.data;
    },
    updatePlayer: async (data: AdminPlayer): Promise<AdminPlayer> => {
        const response = await api.put<AdminPlayer>(`/players`, data);
        return response.data;
    },

    getAllStats: async (): Promise<PlayerDailyStat[]> => {
        const response = await api.get<PlayerDailyStat[]>('/stats');
        return response.data;
    },

    resetAllStats: async (): Promise<{ message: string }> => {
        const response = await api.put<{ message: string }>('/stats/reset');
        return response.data;
    },
};
