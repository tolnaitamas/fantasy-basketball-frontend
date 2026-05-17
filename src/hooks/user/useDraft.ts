import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import { draftService } from '../../services/draftService';
import type { AdminPlayer } from '../../types/AdminPlayer';

export const useDraft = () => {
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState('');

    const currentUserId = useSelector((state: RootState) => state.auth.userId) || 0;
    const currentLeagueId = useSelector((state: RootState) => state.league.leagueId) || 0;
    const draftType = useSelector((state: RootState) => state.league.draftType);
    const teamStartingBudget = useSelector((state: RootState) => state.team.budget) || 0;

    const { data: draftStatus, isLoading: isStatusLoading } = useQuery({
        queryKey: ['draftStatus', currentLeagueId],
        queryFn: () => draftService.getDraftStatus(currentLeagueId),
        refetchInterval: 1000,
        enabled: !!currentLeagueId,
    });

    const { data: availablePlayers = [], isLoading: isPlayersLoading } = useQuery({
        queryKey: ['availablePlayers', currentLeagueId],
        queryFn: () => draftService.getAvailablePlayers(currentLeagueId),
        refetchInterval: 2000,
        enabled: !!currentLeagueId && !draftStatus?.finished,
    });

    const { data: myRoster = [], isLoading: isRosterLoading } = useQuery({
        queryKey: ['myRoster', currentUserId],
        queryFn: () => draftService.getMyRoster(currentUserId),
        refetchInterval: 2000,
        enabled: !!currentUserId,
    });

    const pickMutation = useMutation({
        mutationFn: (playerId: number) =>
            draftService.pickPlayer({
                leagueId: currentLeagueId,
                userId: currentUserId,
                playerId: playerId,
            }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['availablePlayers'] });
            queryClient.invalidateQueries({ queryKey: ['myRoster'] });
            queryClient.invalidateQueries({ queryKey: ['draftStatus'] });
            setSearchTerm('');
        },
        onError: (error: any) => {
            alert(error.response?.data || 'Hiba történt a választásnál! Talán már elvitték?');
        },
    });

    const isLoading = isStatusLoading || isPlayersLoading || isRosterLoading;
    const isMyTurn = draftStatus?.currentTurnUserId === currentUserId;
    const isFinished = draftStatus?.finished;

    const rawRoster: any = myRoster;
    const rosterArray = Array.isArray(rawRoster) ? rawRoster : rawRoster?.players || [];

    const spentBudget = rosterArray.reduce(
        (sum: number, player: AdminPlayer) => sum + (player.draftValue || 0),
        0
    );
    const remainingBudget = teamStartingBudget - spentBudget;

    const positionCounts = rosterArray.reduce(
        (acc: Record<string, number>, player: AdminPlayer) => {
            acc[player.primaryPosition] = (acc[player.primaryPosition] || 0) + 1;
            return acc;
        },
        {}
    );

    const handlePick = (playerId: number) => {
        if (!isMyTurn || pickMutation.isPending) return;
        pickMutation.mutate(playerId);
    };

    const filteredPlayers = availablePlayers.filter((player) =>
        player.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return {
        currentUserId,
        currentLeagueId,
        draftType,
        draftStatus,
        searchTerm,
        setSearchTerm,
        isLoading,
        isMyTurn,
        isFinished,
        rosterArray,
        remainingBudget,
        positionCounts,
        filteredPlayers,
        handlePick,
        isPickPending: pickMutation.isPending,
    };
};
