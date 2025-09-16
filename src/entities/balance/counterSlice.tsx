import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { getDataFromLocalStorage } from "../localstorage/getLocalstorage"


export interface CounterState {
    balance: number,
    weight: number, 
}

const initialState: CounterState = {
    balance: 0,
    weight: 0,
}

export const tickThunk = createAsyncThunk(
    "system/tick",
    async (_, { getState }) => {
        const state = getState() as { counter: CounterState }
        return { weight: state.counter.weight }
    }
)

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        incrementByAmount: (state, action: PayloadAction<number>) => {
            state.balance += action.payload
        },
        decrementByAmount: (state, action: PayloadAction<number>) => {
            state.balance -= action.payload
        },
        setWeight: (state, userName: PayloadAction<string>) => {
            const userData = getDataFromLocalStorage(userName.payload);
            const userPokemonsArray = userData.pokemons;
            let summaryWeight = userPokemonsArray.reduce((sum: number, pokemon: any) => sum + pokemon.weight, 0)
            state.weight = summaryWeight;
        },
        setBalance: (state, userName: PayloadAction<string>) => {
            const userData = getDataFromLocalStorage(userName.payload);
            state.balance = userData.balance;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(tickThunk.fulfilled, (state, action) => {
            if (action.payload?.weight !== undefined) {
                state.balance += action.payload.weight * 10
            }
        })
    },
})

export const { incrementByAmount, decrementByAmount, setWeight, setBalance } = counterSlice.actions

export default counterSlice.reducer

// export const tickThunk = createAsyncThunk(
//   "system/tick",
//   async (_, { dispatch, getState }) => {
//     const pokemons = getState().pokemonsSlice.pokemons

//     return { pokemons }; 
//   }
// );

// setInterval(() => {
//   dispatch(tickThunk())
// })

// export const moneySlice = createSlice({
//   name: "money",
//   initialState,
//   reducers: {},
//   extraReducers: (builder) => {
//     builder.addCase(tickThunk.fulfilled, (state, action) => {
//       if (action.payload?.pokemonCount !== undefined) {
//         state.coins += action.payload.pokemonCount * 2;
//       }
//     });
//   },
// });