import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthPage from "./AuthPage/AuthPage";
import GamePage from "./GamePage/GamePage";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import AuthorizedGuard from "./AuthPage/AuthForm/withValidation";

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
                        <AuthorizedGuard>
                            <GamePage/>
                        </AuthorizedGuard>
                    </Provider>
                }/>
            </Routes>
        </BrowserRouter>
    )
}

export default App