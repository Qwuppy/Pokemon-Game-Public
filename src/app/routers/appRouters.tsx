import { BrowserRouter, Route, Routes } from "react-router-dom"
import AuthPage from "../../pages/authPage/ui/authPage"
import AuthorizedGuard from "../../xxx/withValidation"
import GamePage from "../../pages/gamePage/ui/gamePage"

export const AppRouter= () => {

    return (
        <BrowserRouter>
            <Routes>         
                <Route path="*" element={<AuthPage/>}/>        
                <Route path="GamePage" element={
                    <AuthorizedGuard>
                        <GamePage/>
                    </AuthorizedGuard>
                }/>
            </Routes>
        </BrowserRouter>
    )
}