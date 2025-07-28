import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./authApi";
import { setupListeners } from "@reduxjs/toolkit/query/react";
import counterReducer from './counterSlice'
import authReducer from './authSlice'
// import authReducer from './authSlice' 

export const store = configureStore({
    reducer: {
        auth: authReducer,
        counter: counterReducer,
        [authApi.reducerPath] : authApi.reducer,
        
    },
    middleware: (getDefaultMiddleware)  => 
        getDefaultMiddleware().concat(authApi.middleware),
});

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
setupListeners(store.dispatch);