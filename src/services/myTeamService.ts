import type { FullRosterResponse } from '../types/FullRostersResponse';
import api from './api';

export const myTeamService = {
    getFullRoster: async (userId: number): Promise<FullRosterResponse> => {
        const response = await api.get<FullRosterResponse>(`/rosters/user/${userId}/full-roster`);
        return response.data;
    },

    updatePosition: async (
        teamId: number,
        playerId: number,
        newPosition: string
    ): Promise<void> => {
        const response = await api.patch(`/rosters/${teamId}/players/${playerId}/position`, {
            newPosition: newPosition,
        });
        return response.data;
    },
};
