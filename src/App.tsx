import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthPage from "./AuthPage/AuthPage";
import GamePage from "./GamePage/GamePage";
import { useAppDispatch } from "./redux/hooks";
import { useEffect } from "react";
import { setUser } from "./redux/authSlice";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { ApiProvider } from "@reduxjs/toolkit/query/react";
import { pokemonApi } from "./redux/pokemonApi";

function App() {

    // const dispatch = useAppDispatch();
    // const user = JSON.parse(localStorage.getItem("user") || "{}");

    // useEffect(() => {
    //     dispatch(setUser(user));
    // }, []); 


// 1 05
    return (
        <BrowserRouter>
            <Routes>
                <Route path="*" element={<AuthPage/>}/>
                <Route path="GamePage" element={
                    <Provider store={store}>
                        <GamePage/>
                    </Provider>
                }/>
            </Routes>
        </BrowserRouter>
    )
}

export default App