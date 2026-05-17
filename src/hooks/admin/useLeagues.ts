import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '../../services/adminService';
import type { League } from '../../types/League';

export const useLeagues = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [leagueToDelete, setLeagueToDelete] = useState<League | null>(null);

    const queryClient = useQueryClient();

    const {
        data: leagues,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['adminLeagues'],
        queryFn: adminService.getAllLeagues,
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => adminService.deleteLeague(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminLeagues'] });
            setLeagueToDelete(null);
        },
        onError: () => {
            alert('Hiba történt a liga törlésekor!');
            setLeagueToDelete(null);
        },
    });

    const filteredLeagues =
        leagues?.filter((league) =>
            league.leagueName.toLowerCase().includes(searchTerm.toLowerCase())
        ) || [];

    const openDeleteModal = (league: League) => setLeagueToDelete(league);
    const closeDeleteModal = () => setLeagueToDelete(null);
    const confirmDelete = () => {
        if (leagueToDelete) {
            deleteMutation.mutate(leagueToDelete.id);
        }
    };

    return {
        searchTerm,
        setSearchTerm,
        filteredLeagues,
        isLoading,
        isError,
        leagueToDelete,
        isDeletePending: deleteMutation.isPending,
        openDeleteModal,
        closeDeleteModal,
        confirmDelete,
    };
};
