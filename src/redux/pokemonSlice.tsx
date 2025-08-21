import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './store';

interface PokemonData {
    id: string | null,
    name: string | null,
    imgUrl: string | null,
}

export interface PokemonState {
    pokemons: PokemonData[]
}


const initialState: PokemonState = {
    pokemons: [
        { id: null, name: null, imgUrl: null }
    ]
};

export const pokemonSlice = createSlice({
    name: 'pokemons',
    initialState,
    reducers: {
        setPokemons: (
            state, 
            action: PayloadAction<PokemonData[]>
        ) => {
            if (state.pokemons[0].id == null) {
                state.pokemons = action.payload;
            } else {
                state.pokemons = [...state.pokemons, ...action.payload];
            }
        },
    }
})

export const selectedPokemons = (state: RootState) => state.pokemons;

export const { setPokemons } = pokemonSlice.actions;

export default pokemonSlice.reducer;

