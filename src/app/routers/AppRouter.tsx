import { createBrowserRouter } from "react-router-dom";
import GamePage from "@/pages/gamePage/ui/GamePage";
import AuthPage from "@/pages/authPage/ui/AuthPage";
import AuthorizedGuard from "@/entities/user/lib/validation/withValidation";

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