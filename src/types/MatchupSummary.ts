export interface MatchupSummary {
    matchupId: number;
    weekNumber: number;
    team1Name: string;
    team2Name: string;
    team1Score: number | null;
    team2Score: number | null;
    winnerTeamId: number | null;
}
