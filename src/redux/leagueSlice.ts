import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface LeagueState {
    leagueId: number | null;
    leagueName: string | null;
    inviteCode: string | null;
    scoringType: string | null;
    draftType: string | null;
    creatorId: number | null;
}

const initialState: LeagueState = {
    leagueId: null,
    leagueName: null,
    inviteCode: null,
    scoringType: null,
    draftType: null,
    creatorId: null,
};

const leagueSlice = createSlice({
    name: 'league',
    initialState,
    reducers: {
        setLeagueInfo: (state, action: PayloadAction<LeagueState>) => {
            state.leagueId = action.payload.leagueId;
            state.leagueName = action.payload.leagueName;
            state.inviteCode = action.payload.inviteCode;
            state.scoringType = action.payload.scoringType;
            state.draftType = action.payload.draftType;
            state.creatorId = action.payload.creatorId;
        },
        clearLeagueInfo: (state) => {
            state.leagueId = null;
            state.leagueName = null;
            state.inviteCode = null;
            state.scoringType = null;
            state.draftType = null;
            state.creatorId = null;
        },
    },
});

export const { setLeagueInfo, clearLeagueInfo } = leagueSlice.actions;
export default leagueSlice.reducer;
