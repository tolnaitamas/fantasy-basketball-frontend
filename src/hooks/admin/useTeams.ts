import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '../../services/adminService';
import type { Team } from '../../types/Team';

export const useTeams = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [teamToDelete, setTeamToDelete] = useState<Team | null>(null);
    const [isResetModalOpen, setIsResetModalOpen] = useState(false);

    const queryClient = useQueryClient();

    const {
        data: teams,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['adminTeams'],
        queryFn: adminService.getAllTeams,
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => adminService.deleteTeam(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminTeams'] });
            setTeamToDelete(null);
        },
        onError: () => {
            alert('Hiba történt a csapat törlésekor!');
            setTeamToDelete(null);
        },
    });

    const resetMutation = useMutation({
        mutationFn: adminService.resetAllTeams,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['adminTeams'] });
            setIsResetModalOpen(false);
            alert(data?.message || 'Minden csapat sikeresen alaphelyzetbe állítva!');
        },
        onError: () => {
            alert('Hiba történt a csapatok nullázásakor!');
            setIsResetModalOpen(false);
        },
    });

    const filteredTeams =
        teams?.filter((team) => team.teamName.toLowerCase().includes(searchTerm.toLowerCase())) ||
        [];

    const openDeleteModal = (team: Team) => setTeamToDelete(team);
    const closeDeleteModal = () => setTeamToDelete(null);
    const confirmDelete = () => {
        if (teamToDelete) deleteMutation.mutate(teamToDelete.id);
    };

    const openResetModal = () => setIsResetModalOpen(true);
    const closeResetModal = () => setIsResetModalOpen(false);
    const confirmReset = () => {
        resetMutation.mutate();
    };

    return {
        searchTerm,
        setSearchTerm,
        filteredTeams,
        isLoading,
        isError,
        teamToDelete,
        isDeletePending: deleteMutation.isPending,
        openDeleteModal,
        closeDeleteModal,
        confirmDelete,
        isResetModalOpen,
        isResetPending: resetMutation.isPending,
        openResetModal,
        closeResetModal,
        confirmReset,
    };
};
