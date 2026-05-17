import type { MatchupSummary } from '../types/MatchupSummary';
import type { TeamSummary } from '../types/TeamSummary';
import api from './api';

export const leagueService = {
    getStandings: async (leagueId: number): Promise<TeamSummary[]> => {
        const response = await api.get<TeamSummary[]>(`/teams/league/${leagueId}/all-summary`);
        return response.data;
    },

    getMatchups: async (leagueId: number): Promise<MatchupSummary[]> => {
        const response = await api.get<MatchupSummary[]>(`/matchups/league/${leagueId}/summary`);
        return response.data;
    },
};
