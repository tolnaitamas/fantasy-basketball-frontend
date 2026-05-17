import api from './api';

export const profileService = {
    updateTeamName: async (leagueId: number, teamId: number, newTeamName: string) => {
        const response = await api.patch(`/teams/league/${leagueId}/team/${teamId}/name`, {
            newTeamName,
        });
        return response.data;
    },

    updateProfile: async (data: { newUsername?: string; newPassword?: string }) => {
        const response = await api.patch('/users/me/profile', data);
        return response.data;
    },

    updateLeagueName: async (leagueId: number, userId: number, newLeagueName: string) => {
        const response = await api.patch(`/leagues/${leagueId}/user/${userId}/name`, {
            newLeagueName,
        });
        return response.data;
    },
};
