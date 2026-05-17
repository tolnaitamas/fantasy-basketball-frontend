export interface LoginResponse {
    message: string;
    token: string;
    id: number;
    username: string;
    role: string;
    teamId: number | null;
    teamName: string | null;
    budget: number | null;
    leagueId: number | null;
    leagueName: string | null;
    inviteCode: string | null;
    scoringType: string | null;
    draftType: string | null;
    creatorId: number | null;
}
