import { Provider } from "react-redux";
import { store } from "../redux/store";
import GamePageInventoryComponent from "./GamePageContent/GamePageInventory/Inventory";
import GamePageOpenAndCloseContComponent from "./GamePageContent/GamePageOpenAndCloseCont/GamePageOpenAndCloseCont";
import GamePageShopComponent from "./GamePageContent/GamePageShop/GamePageShop";
import GamePageHeaderComponent from "./GamePageHeader/GamePageHeader";
import "./GamePageStyles.css"
import "@fontsource/inter";




const GamePage = () => {

    // const {name} = useAppSelector(selectAuth)

    // const navigate = useNavigate();

    return (
        <> 
            <div className="border GamePageBorder">
                <Provider store={store}>
                    <GamePageHeaderComponent />
                </Provider>
                <div className="container content">
                    <GamePageInventoryComponent />
                    <GamePageOpenAndCloseContComponent />
                    <GamePageShopComponent />
                </div>
            </div>
        </>
    )

}

export default GamePage