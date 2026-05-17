import type { AdminPlayer } from '../types/AdminPlayer';
import type { DraftStatus } from '../types/DraftStatus';
import type { PickRequest } from '../types/PickRequest';
import api from './api';

export const draftService = {
    getDraftStatus: async (leagueId: number): Promise<DraftStatus> => {
        const response = await api.get<DraftStatus>(`/draft/status/league/${leagueId}`);
        return response.data;
    },

    getAvailablePlayers: async (leagueId: number): Promise<AdminPlayer[]> => {
        const response = await api.get<AdminPlayer[]>(`/players/available/league/${leagueId}`);
        return response.data;
    },

    getMyRoster: async (userId: number): Promise<AdminPlayer[]> => {
        const response = await api.get<AdminPlayer[]>(`/players/user/${userId}`);
        return response.data;
    },

    pickPlayer: async (data: PickRequest): Promise<string> => {
        const response = await api.post('/draft/pick', data);
        return response.data;
    },
};
