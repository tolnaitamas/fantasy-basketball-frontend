import type { LeagueMessage } from '../types/LeagueMessage';
import type { RosterResponse } from '../types/RosterResponse';
import type { SendMessagePayload } from '../types/SendMessagePayload';
import api from './api';

export const mainPageService = {
    getMyRoster: async (): Promise<RosterResponse> => {
        const response = await api.get<RosterResponse>('/rosters/my-roster');
        return response.data;
    },

    getLeagueMessages: async (id: number): Promise<LeagueMessage[]> => {
        const response = await api.get<LeagueMessage[]>(`/messages/league/${id}`);
        return response.data;
    },

    sendMessage: async (payload: SendMessagePayload): Promise<void> => {
        const response = await api.post('/messages/save', payload);
        return response.data;
    },
};
