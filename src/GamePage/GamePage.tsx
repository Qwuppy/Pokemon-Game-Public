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
import { useAppDispatch } from "../redux/hooks";
import { selectedPokemons, setPokemons } from "../redux/pokemonSlice";

const appendPokemonDataToPokemonState = async (pokemonId: any) => {

    const dispatch = useAppDispatch();

    const response = await useGetPokemonQuery(`${pokemonId}`);

    if (response.isSuccess) {
        dispatch(setPokemons([{
            id: pokemonId,
            name: response.data.forms[0].name,
            imgUrl: response.data.forms[0].url,
        }]))
    }


}

const parseLocalStorageForPokemonData = async (data: any) => {
    const initialArray = data.pokemons;
    
    for (let index = 0; index < initialArray.length; index++) {
        appendPokemonDataToPokemonState(initialArray[index].id);
    }
}

const GamePage = () => {
    const navigate = useNavigate();

    const {name} = useAppSelector(selectAuth);

    const {pokemons} = useAppSelector(selectedPokemons);
    console.log(pokemons);
    useEffect(() => {
        if (name === null) {
            navigate('/*');
        }
    }, []); 
    
    parseLocalStorageForPokemonData(
        JSON.parse(localStorage.getItem(name || '') || '')
    )

    // isPokemonDataIncludesInLocalStorage(
    //     JSON.parse(localStorage.getItem(name || '') || ''),
    //     name
    // )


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