export interface PlayerStat {
    gameDate: string;
    pts: number;
    fg3m: number;
    fga: number;
    fgm: number;
    fta: number;
    ftm: number;
    reb: number;
    ast: number;
    stl: number;
    blk: number;
    tov: number;
    fantasyPoints: number;
}

export interface FullRosterPlayer {
    id: number;
    name: string;
    playerUrl: string;
    rosterPosition: string;
    primaryPosition: string;
    stat: PlayerStat;
}

export interface FullRosterResponse {
    players: FullRosterPlayer[];
}
