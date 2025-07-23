import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthPage from "./AuthPage/AuthPage";
import GamePage from "./GamePage/GamePage";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="*" element={<AuthPage/>}/>
                <Route path="GamePage" element={

                    <GamePage />

                }/>
            </Routes>
        </BrowserRouter>
        // <>
        //     <AuthPage />
        // </>
    )
}

export default App