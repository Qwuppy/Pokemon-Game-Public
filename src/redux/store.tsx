import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./authApi";
import { setupListeners } from "@reduxjs/toolkit/query/react";
import counterReducer from './counterSlice'
import authReducer from './authSlice'
import pokemonReducer from './pokemonSlice'
import weightReducer from "./weightSlice";
import { pokemonApi } from "./pokemonApi";


export const store = configureStore({
    reducer: {
        auth: authReducer,
        counter: counterReducer,
        weight: weightReducer,
        pokemons: pokemonReducer,
        [authApi.reducerPath] : authApi.reducer,
        [pokemonApi.reducerPath] : pokemonApi.reducer,
    },
    middleware: (getDefaultMiddleware)  => getDefaultMiddleware().concat([authApi.middleware, pokemonApi.middleware])
});

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
setupListeners(store.dispatch);
