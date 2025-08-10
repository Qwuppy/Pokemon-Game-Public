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
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGetPokemonQuery } from "../redux/pokemonApi";

const isPokemonDataIncludesInLocalStorage = async (data: any, userName: any) => {
    const initialArray = data.pokemons;
    const finalArray = [];
    for (let index = 0; index < initialArray.length; index++) {
        console.log('1 initial array)', initialArray[index]);
        if (initialArray[index].name == null || initialArray[index].img == null) {
            console.log('2 id in initial array)', initialArray[index].id)
            const response = await useGetPokemonQuery(`${initialArray[index].id}`);
            console.log('3 response) ', response);
            console.log('4 response status) ', response.status);
            if (response.isSuccess) {
                console.log('5 is response succes) ', 'yes');
                finalArray[index] = {
                    name: response.data.forms[0].name,
                    id: initialArray[index].id,
                    img: response.data.forms[0].url,
                    // perSecond: null
                };
            }
            console.log('6 final array by index) ', finalArray[index]);

        } else {
            finalArray[index] = initialArray[index];
            console.log('6 final array by index) ', finalArray[index]);
        }
        
        if (finalArray[index] !== undefined) {
            if (userName !== undefined) {
                if (data.token !== undefined) {
                    console.log('7 final array) ', finalArray);
                    console.log('8 starting editing ls');
                    localStorage.setItem(userName, JSON.stringify({
                        token: data.token,
                        pokemons: finalArray
                    }))
                    console.log('9) edited')
                }
            }
        }
    }
}

const GamePage = () => {
    const navigate = useNavigate();

    const {name} = useAppSelector(selectAuth);

    useEffect(() => {
        if (name === null) {
            navigate('/*');
        }
    }, []); 

    isPokemonDataIncludesInLocalStorage(
        JSON.parse(localStorage.getItem(name || '') || ''),
        name
    )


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