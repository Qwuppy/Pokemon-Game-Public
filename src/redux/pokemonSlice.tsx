import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './store';

interface PokemonData {
    id: number | null,
    name: string | null,
    imgUrl: string | null,
    nickName: string | null,
    weight: number | null,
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
        },
    }
})

export const selectedPokemons = (state: RootState) => state.pokemons;

export const { setPokemons } = pokemonSlice.actions;

export default pokemonSlice.reducer;

// reducers: {
//     setPokemons: (state, action: PayloadAction<PokemonData[]>) => {
//       // Находим максимальный id среди уже существующих
//       const lastId = state.pokemons.length
//         ? Math.max(...state.pokemons.map(p => p.id ?? 0))
//         : 0;
  
//       // Формируем новых покемонов с уникальными id
//       const newPokemons = action.payload.map((p, i) => ({
//         ...p,
//         id: lastId + i + 1, // Присваиваем id начиная с lastId+1
//       }));
  
//       if (state.pokemons[0]?.id == null) {
//         state.pokemons = newPokemons;
//       } else {
//         state.pokemons = [...state.pokemons, ...newPokemons];
//       }
//     },
//   }
  