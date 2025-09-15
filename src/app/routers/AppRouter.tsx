import { createBrowserRouter } from "react-router-dom";
import AuthorizedGuard from "@/entities/user/lib/validation/withValidation";
import AuthPage from "@pages/authPage/ui/authPage";
import GamePage from "@pages/gamePage/ui/gamePage";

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