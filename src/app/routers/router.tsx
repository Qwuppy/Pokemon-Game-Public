import { createBrowserRouter } from "react-router-dom";
import AuthPage from "../../pages/authPage/ui/authPage";
import GamePage from "../../pages/gamePage/ui/gamePage";
import AuthorizedGuard from "../../entities/validation/withValidation";


const router = createBrowserRouter([
    {
        path: '*', 
        element: <AuthPage />,
    },
    {
        path: 'GamePage',
        element: 
            <AuthorizedGuard>
                <GamePage />
            </AuthorizedGuard>
    }
])

export default router;