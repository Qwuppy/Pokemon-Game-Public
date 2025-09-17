import { setupListeners } from '@reduxjs/toolkit/query';
import { configureStore } from "@reduxjs/toolkit";

// api
import { authApi } from '@entities/user/api/authApi';
import { pokemonApi } from '@entities/pokemon/api/pokemonApi';

// reducers
import counterReducer from '@entities/balance/counterSlice'
import authReducer from '@entities/user/model/authSlice'
import pokemonReducer from '@entities/pokemon/model/pokemonSlice'
import itemReducer from '@entities/items/model/itemSlice'

// middleware
import { middlewareCastom } from './middleware/middleware';



export const store = configureStore({
    reducer: {
        auth: authReducer,
        counter: counterReducer,
        pokemons: pokemonReducer,
        items: itemReducer,
        [authApi.reducerPath] : authApi.reducer,
        [pokemonApi.reducerPath] : pokemonApi.reducer,
    },
    middleware: (getDefaultMiddleware)  => 
        getDefaultMiddleware()
            .prepend(middlewareCastom)
            .concat([
                authApi.middleware, 
                pokemonApi.middleware,
            ]),
});

export type AppDispatch = typeof store.dispatch
setupListeners(store.dispatch);
