import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import { myTeamService } from '../../services/myTeamService';

export const POSITION_ORDER = ['PG', 'SG', 'SF', 'PF', 'C', 'BENCH'];
export const STANDARD_POSITIONS = ['PG', 'SG', 'SF', 'PF', 'C'];

export const getAllowedPositions = (primaryPos: string): string[] => {
    const index = STANDARD_POSITIONS.indexOf(primaryPos);

    if (index === -1) return ['BENCH'];

    const allowed = [];

    if (index > 0) allowed.push(STANDARD_POSITIONS[index - 1]);

    allowed.push(STANDARD_POSITIONS[index]);

    if (index < STANDARD_POSITIONS.length - 1) allowed.push(STANDARD_POSITIONS[index + 1]);

    allowed.push('BENCH');

    return allowed;
};

export const useMyTeam = () => {
    const queryClient = useQueryClient();

    const userId = useSelector((state: RootState) => state.auth.userId);
    const teamId = useSelector((state: RootState) => state.team.teamId);
    const teamName = useSelector((state: RootState) => state.team.teamName);

    const { data: rosterData, isLoading } = useQuery({
        queryKey: ['fullRoster', userId],
        queryFn: () => myTeamService.getFullRoster(userId as number),
        enabled: !!userId,
    });

    const updatePositionMutation = useMutation({
        mutationFn: ({ playerId, newPosition }: { playerId: number; newPosition: string }) =>
            myTeamService.updatePosition(teamId as number, playerId, newPosition),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['fullRoster', userId] });
        },
        onError: () => {
            alert('Hiba történt a pozíció mentésekor!');
        },
    });

    const handlePositionChange = (playerId: number, newPosition: string) => {
        if (!teamId || !rosterData) return;

        const targetPlayer = rosterData.players.find((p: any) => p.id === playerId);
        if (!targetPlayer) return;

        const oldPosition = targetPlayer.rosterPosition;

        if (oldPosition === newPosition) return;

        let currentBenchCount = rosterData.players.filter(
            (p: any) => p.rosterPosition === 'BENCH'
        ).length;
        if (oldPosition === 'BENCH' && newPosition !== 'BENCH') {
            currentBenchCount -= 1;
        } else if (oldPosition !== 'BENCH' && newPosition === 'BENCH') {
            currentBenchCount += 1;
        }

        if (currentBenchCount < 5) {
            alert(
                'A csere nem hajtható végre! Legalább 5 játékosnak a kispadon (BENCH) kell maradnia.'
            );
            return;
        }

        updatePositionMutation.mutate({ playerId, newPosition });
    };

    const sortedPlayers = rosterData?.players
        ? [...rosterData.players].sort((a, b) => {
              const indexA = POSITION_ORDER.indexOf(a.rosterPosition);
              const indexB = POSITION_ORDER.indexOf(b.rosterPosition);
              return (indexA !== -1 ? indexA : 999) - (indexB !== -1 ? indexB : 999);
          })
        : [];

    return {
        teamName,
        isLoading,
        sortedPlayers,
        handlePositionChange,
        isPending: updatePositionMutation.isPending,
    };
};
