import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '../../services/adminService';

export const usePlayersStat = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isResetModalOpen, setIsResetModalOpen] = useState(false);

    const queryClient = useQueryClient();

    const {
        data: stats,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['adminStats'],
        queryFn: adminService.getAllStats,
    });

    const resetMutation = useMutation({
        mutationFn: adminService.resetAllStats,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminStats'] });
            setIsResetModalOpen(false);
            alert('Minden statisztika sikeresen lenullázva!');
        },
        onError: () => {
            alert('Hiba történt a statisztikák nullázásakor!');
            setIsResetModalOpen(false);
        },
    });

    const filteredStats =
        stats?.filter(
            (stat: any) =>
                stat.id.toString().includes(searchTerm) ||
                stat.playerId.toString().includes(searchTerm)
        ) || [];

    const openResetModal = () => setIsResetModalOpen(true);
    const closeResetModal = () => setIsResetModalOpen(false);
    const confirmReset = () => {
        resetMutation.mutate();
    };

    return {
        searchTerm,
        setSearchTerm,
        filteredStats,
        isLoading,
        isError,
        isResetModalOpen,
        isResetPending: resetMutation.isPending,
        openResetModal,
        closeResetModal,
        confirmReset,
    };
};
