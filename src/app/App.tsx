import { RouterProvider } from "react-router-dom";
import { Providers } from "./providers/providers";
import router from "./routers/router";

function App() {

    return (
        <Providers>
            <RouterProvider router={router} />
        </Providers>
    )
}

export default App
