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
        incrementByAmount: (state, action: PayloadAction<number>) => {
            state.value += action.payload
        },
        decrementByAmount: (state, action: PayloadAction<number>) => {
            state.value -= action.payload
        },
        
    },
})

export const { incrementByAmount, decrementByAmount, autoIncrement, autoIncrementByAmount } = counterSlice.actions

export default counterSlice.reducer