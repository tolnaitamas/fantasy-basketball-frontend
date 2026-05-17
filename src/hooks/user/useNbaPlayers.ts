import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { playerService } from '../../services/playerService';

export const useNbaPlayers = () => {
    const [searchTerm, setSearchTerm] = useState<string>('');

    const {
        data: players,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['allPlayersWithStats'],
        queryFn: playerService.getAllPlayersWithStats,
    });

    const filteredPlayers =
        players?.filter((player: any) =>
            player.name.toLowerCase().includes(searchTerm.toLowerCase())
        ) || [];

    return {
        searchTerm,
        setSearchTerm,
        isLoading,
        isError,
        filteredPlayers,
    };
};
