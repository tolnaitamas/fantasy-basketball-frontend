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

export interface NbaPlayerWithStat {
    playerId: number;
    name: string;
    playerUrl: string;
    stat: PlayerStat;
}
