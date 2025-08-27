import { Provider } from "react-redux";
import { store } from "../redux/store";
import GamePageInventoryComponent from "./GamePageContent/GamePageInventory/Inventory";
import GamePageOpenAndCloseContComponent from "./GamePageContent/GamePageOpenAndCloseCont/GamePageOpenAndCloseCont";
import GamePageShopComponent from "./GamePageContent/GamePageShop/GamePageShop";
import GamePageHeaderComponent from "./GamePageHeader/GamePageHeader";
import "./GamePageStyles.css"
import "@fontsource/inter";
import { useAppSelector } from "../redux/hooks";
import { selectAuth } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { selectedPokemons } from "../redux/pokemonSlice";

const GamePage = () => {
    const navigate = useNavigate();

    const {name} = useAppSelector(selectAuth);

    const {pokemons} = useAppSelector(selectedPokemons);

    useEffect(() => {
        if (name === null) {
            navigate('/*');
        }
        console.log(localStorage.getItem(name || ''))
        // console.log(pokemons);
    }, []); 
    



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