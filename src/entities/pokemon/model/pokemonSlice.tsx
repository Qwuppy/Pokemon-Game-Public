import type { RootState } from '@app/store-types';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'


export interface PokemonData {
    id: number | null,
    name: string | null,
    imgUrl: string | null,
    nickName: string | null,
    weight: number | null,
}

interface ChangePokemonNickNamePayload {
    name: string | null,
    id: number | null,
}

export interface PokemonState {
    pokemons: PokemonData[],
}

const initialState: PokemonState = {
    pokemons: [
        { 
            id: null, 
            name: null, 
            imgUrl: null,
            nickName: null,
            weight: null,
        }
    ]
};

export const pokemonSlice = createSlice({



    name: 'pokemons',
    initialState,
    reducers: {
        setPokemons: (
            state, 
            action: PayloadAction<Omit<PokemonData, 'id'>[]>
        ) => {
            const pokemons = action.payload;
            
            const lastId = state.pokemons.length 
                ? Math.max(...state.pokemons.map(p => p.id ?? 0)) 
                : 0;

            const newPokemons: PokemonData[] = pokemons.map((p, i) => ({
                ...p,
                id: lastId + i + 1
            }));

            if (state.pokemons[0]?.id == null) {
                state.pokemons = newPokemons.map((p, i) => ({
                    ...p,
                    id: i
                }));
            } else {
                state.pokemons = [...state.pokemons, ...newPokemons]
            }
            console.log(state.pokemons);
        },
        renderPokemons: (
            state, 
            action: PayloadAction<Omit<PokemonData, 'id'>[]>
        ) => {

            const pokemons = action.payload;

            const newPokemons: PokemonData[] = pokemons.map((p, i) => ({
                ...p,
                id: i
            }));

            state.pokemons = newPokemons
            console.log(state.pokemons);

        },
        changePokemonNickName: (
            state,
            action: PayloadAction<ChangePokemonNickNamePayload>
        ) => {
            const { id, name } = action.payload;
            const pokemon = state.pokemons.find(p => p.id === id)
            if (pokemon) {
                pokemon.name = name;
            }
        }
    }
})

export const selectedPokemons = (state: RootState) => state.pokemons;

export const { setPokemons, changePokemonNickName, renderPokemons } = pokemonSlice.actions;

export default pokemonSlice.reducer;