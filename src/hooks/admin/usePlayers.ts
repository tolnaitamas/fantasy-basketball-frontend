import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '../../services/adminService';
import type { AdminPlayer, PlayerFormData } from '../../types/AdminPlayer';

const initialFormData: PlayerFormData = {
    name: '',
    primaryPosition: '',
    draftValue: 0,
    playerUrl: '',
};

export const usePlayers = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const [playerToDelete, setPlayerToDelete] = useState<AdminPlayer | null>(null);
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);

    const [playerToEdit, setPlayerToEdit] = useState<AdminPlayer | null>(null);
    const [formData, setFormData] = useState<PlayerFormData>(initialFormData);

    const queryClient = useQueryClient();

    const {
        data: players,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['adminPlayers'],
        queryFn: adminService.getAllPlayers,
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => adminService.deletePlayer(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminPlayers'] });
            setPlayerToDelete(null);
        },
    });

    const createMutation = useMutation({
        mutationFn: (data: PlayerFormData) => adminService.createPlayer(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminPlayers'] });
            closeFormModal();
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ data }: { data: AdminPlayer }) => adminService.updatePlayer(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminPlayers'] });
            closeFormModal();
        },
    });

    const openCreateModal = () => {
        setPlayerToEdit(null);
        setFormData(initialFormData);
        setIsFormModalOpen(true);
    };

    const openEditModal = (player: AdminPlayer) => {
        setPlayerToEdit(player);
        setFormData({
            name: player.name,
            primaryPosition: player.primaryPosition,
            draftValue: player.draftValue,
            playerUrl: player.playerUrl,
        });
        setIsFormModalOpen(true);
    };

    const closeFormModal = () => {
        setIsFormModalOpen(false);
        setPlayerToEdit(null);
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (playerToEdit) {
            const fullPlayerUpdate: AdminPlayer = {
                ...formData,
                id: playerToEdit.id,
            };

            updateMutation.mutate({ data: fullPlayerUpdate });
        } else {
            createMutation.mutate(formData);
        }
    };

    const openDeleteModal = (player: AdminPlayer) => setPlayerToDelete(player);
    const closeDeleteModal = () => setPlayerToDelete(null);
    const confirmDelete = () => {
        if (playerToDelete) deleteMutation.mutate(playerToDelete.id);
    };

    const filteredPlayers =
        players?.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase())) || [];

    return {
        searchTerm,
        setSearchTerm,
        filteredPlayers,
        isLoading,
        isError,
        isFormModalOpen,
        playerToEdit,
        formData,
        setFormData,
        openCreateModal,
        openEditModal,
        closeFormModal,
        handleFormSubmit,
        isFormPending: createMutation.isPending || updateMutation.isPending,
        playerToDelete,
        openDeleteModal,
        closeDeleteModal,
        confirmDelete,
        isDeletePending: deleteMutation.isPending,
    };
};
