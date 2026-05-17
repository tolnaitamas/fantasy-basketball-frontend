import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import { leagueService } from '../../services/leagueService';

export const useMatchups = () => {
    const leagueId = useSelector((state: RootState) => state.league.leagueId);

    const [selectedWeek, setSelectedWeek] = useState<number>(1);

    const { data: matchups, isLoading } = useQuery({
        queryKey: ['matchups', leagueId],
        queryFn: () => leagueService.getMatchups(leagueId as number),
        enabled: !!leagueId,
    });

    const availableWeeks = useMemo(() => {
        if (!matchups) return [];
        const weeks = new Set(matchups.map((m: any) => m.weekNumber));
        return Array.from(weeks).sort((a, b) => a - b);
    }, [matchups]);

    const currentWeekMatchups = useMemo(() => {
        if (!matchups) return [];
        return matchups.filter((m: any) => m.weekNumber === selectedWeek);
    }, [matchups, selectedWeek]);

    return {
        selectedWeek,
        setSelectedWeek,
        availableWeeks,
        currentWeekMatchups,
        isLoading,
    };
};
