import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface TeamState {
    teamId: number | null;
    teamName: string | null;
    budget: number | null;
}

const initialState: TeamState = {
    teamId: null,
    teamName: null,
    budget: null,
};

const teamSlice = createSlice({
    name: 'team',
    initialState,
    reducers: {
        setTeamInfo: (state, action: PayloadAction<TeamState>) => {
            state.teamId = action.payload.teamId;
            state.teamName = action.payload.teamName;
            state.budget = action.payload.budget;
        },
        clearTeamInfo: (state) => {
            state.teamId = null;
            state.teamName = null;
            state.budget = null;
        },
    },
});

export const { setTeamInfo, clearTeamInfo } = teamSlice.actions;
export default teamSlice.reducer;
