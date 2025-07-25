import { createSlice } from "@reduxjs/toolkit"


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
        increment: (state) => {
            state.value += 200
        },
        decrement: (state) => {
            state.value -= 200
        },
        
    },
})

export const { increment, decrement, autoIncrement } = counterSlice.actions

export default counterSlice.reducer