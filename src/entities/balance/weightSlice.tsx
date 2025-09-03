import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface WeightState {
    value: number 
}

const initialState: WeightState = {
    value: 0,
}

export const weightSlice = createSlice({
    name: 'weight',
    initialState,
    reducers: {
        setWeight: (state, userName: PayloadAction<string>) => {
            const userData = JSON.parse(localStorage.getItem(userName.payload || '') || '');
            const userPokemonsArray = userData.pokemons;
            let summaryWeight = userPokemonsArray.reduce((sum: number, pokemon: any) => sum + pokemon.weight, 0)
            state.value = summaryWeight;
        },
    },
})

export const { setWeight } = weightSlice.actions

export default weightSlice.reducer
