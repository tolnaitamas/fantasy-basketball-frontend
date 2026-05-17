import type { NbaPlayerWithStat } from '../types/NbaPlayerWithStat';
import api from './api';

export const playerService = {
    getAllPlayersWithStats: async (): Promise<NbaPlayerWithStat[]> => {
        const response = await api.get<NbaPlayerWithStat[]>('/players/with-stat');
        return response.data;
    },
};
