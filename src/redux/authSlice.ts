import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
    isAuthenticated: boolean;
    token: string | null;
    userId: number | null;
    username: string | null;
    role: string | null;
}

const initialState: AuthState = {
    isAuthenticated: false,
    token: null,
    userId: null,
    username: null,
    role: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<AuthState>) => {
            state.isAuthenticated = action.payload.isAuthenticated;
            state.token = action.payload.token;
            state.userId = action.payload.userId;
            state.username = action.payload.username;
            state.role = action.payload.role;
        },
    },
});

export const { loginSuccess } = authSlice.actions;
export default authSlice.reducer;
