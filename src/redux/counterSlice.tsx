import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface CounterState {
    value: number 
}

const initialState: CounterState = {
    value: 0,
}

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        autoIncrement: (state) => {
            state.value += 100
        },
        autoIncrementByAmount: (state, action: PayloadAction<number>) => {
            state.value += action.payload
        },
        increment: (state) => {
            state.value += 200
        },
        decrement: (state) => {
            state.value -= 200
        },
        
    },
})

export const { increment, decrement, autoIncrement, autoIncrementByAmount } = counterSlice.actions

export default counterSlice.reducer