import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./authApi";
import { setupListeners } from "@reduxjs/toolkit/query/react";
import counterReducer from './counterSlice'
import authReducer from './authSlice'
import { pokemonApi } from "./pokemonApi";


export const store = configureStore({
    reducer: {
        auth: authReducer,
        counter: counterReducer,
        [authApi.reducerPath] : authApi.reducer,
        [pokemonApi.reducerPath] : pokemonApi.reducer,
    },
    middleware: (getDefaultMiddleware)  => getDefaultMiddleware().concat([authApi.middleware, pokemonApi.middleware])
    

});

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
setupListeners(store.dispatch);