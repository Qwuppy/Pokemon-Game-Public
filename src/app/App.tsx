import { RouterProvider } from "react-router-dom"
import router from "./routers/AppRouter"
import { Providers } from "./providers/AppProviders"


function App() {

    return (
        <Providers>
            <RouterProvider router={router} />
        </Providers>
    )
}

export default App
