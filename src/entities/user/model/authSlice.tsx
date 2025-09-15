import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@app/store-types';

export interface AuthState {
    name: string | null;
    token: string | null; 
}

const initialState: AuthState = {
    name: null,
    token: null,
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (
            state, 
            action: PayloadAction<{
                name: string; 
                // token: string
            }>
        ) => {
            localStorage.setItem("activeUser", JSON.stringify(action.payload.name));
            state.name = action.payload.name;
        }
    }
})

export const selectAuth = (state: RootState) => state.auth;

export const { setUser } = authSlice.actions;

export default authSlice.reducer; 

