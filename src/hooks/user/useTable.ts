import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import { leagueService } from '../../services/leagueService';

export const useTable = () => {
    const leagueId = useSelector((state: RootState) => state.league.leagueId);
    const leagueName = useSelector((state: RootState) => state.league.leagueName);
    const scoringType = useSelector((state: RootState) => state.league.scoringType);

    const { data: standings, isLoading } = useQuery({
        queryKey: ['standings', leagueId],
        queryFn: () => leagueService.getStandings(leagueId as number),
        enabled: !!leagueId,
    });

    const sortedStandings = standings
        ? [...standings].sort((a, b) => {
              if (scoringType === 'h2h_wins') {
                  if (b.wins !== a.wins) {
                      return b.wins - a.wins;
                  }
                  return b.totalFantasyPoints - a.totalFantasyPoints;
              } else {
                  return b.totalFantasyPoints - a.totalFantasyPoints;
              }
          })
        : [];

    return {
        leagueName,
        scoringType,
        isLoading,
        sortedStandings,
    };
};
