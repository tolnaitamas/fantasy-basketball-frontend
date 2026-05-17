import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import { adminService } from '../../services/adminService';
import type { User } from '../../types/User';

export const useUsers = () => {
    const currentUserId = useSelector((state: RootState) => state.auth.userId);

    const [searchTerm, setSearchTerm] = useState('');
    const [userToDelete, setUserToDelete] = useState<User | null>(null);

    const queryClient = useQueryClient();

    const {
        data: users,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['adminUsers'],
        queryFn: adminService.getAllUsers,
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => adminService.deleteUser(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
            setUserToDelete(null);
        },
        onError: () => {
            alert('Hiba történt a felhasználó törlésekor!');
            setUserToDelete(null);
        },
    });

    const filteredUsers =
        users?.filter((user) => user.username.toLowerCase().includes(searchTerm.toLowerCase())) ||
        [];

    const openDeleteModal = (user: User) => setUserToDelete(user);
    const closeDeleteModal = () => setUserToDelete(null);
    const confirmDelete = () => {
        if (userToDelete) {
            deleteMutation.mutate(userToDelete.id);
        }
    };

    return {
        currentUserId,
        searchTerm,
        setSearchTerm,
        userToDelete,
        isLoading,
        isError,
        filteredUsers,
        openDeleteModal,
        closeDeleteModal,
        confirmDelete,
        isDeletePending: deleteMutation.isPending,
    };
};
