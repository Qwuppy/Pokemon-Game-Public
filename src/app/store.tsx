import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../entities/user/authApi";
import { pokemonApi } from "../entities/pokemon/api/pokemonApi";
import { setupListeners } from "@reduxjs/toolkit/query/react";
import counterReducer from '../entities/balance/counterSlice'
import authReducer from '../entities/user/authSlice'
import pokemonReducer from '../entities/pokemon/model/pokemonSlice'
import weightReducer from "../entities/balance/weightSlice";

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
