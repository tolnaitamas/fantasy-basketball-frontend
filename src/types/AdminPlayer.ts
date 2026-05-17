export interface AdminPlayer {
    id: number;
    name: string;
    primaryPosition: string;
    draftValue: number;
    playerUrl: string;
}

export type PlayerFormData = Omit<AdminPlayer, 'id'>;
