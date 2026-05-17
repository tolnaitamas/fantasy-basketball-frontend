export interface Player {
    id: number;
    name: string;
    playerUrl: string;
    position: string;
}

export interface RosterResponse {
    startingFive: Player[];
}
