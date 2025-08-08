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


const createPokemonsArray = () => {

}

const addPokemonToStorage = (element) => {
    const getPokemon = useGetPokemonQuery(`${element.id}`);
    return {
        name: getPokemon.data.forms[0].name,
        id: element.id,
        img: getPokemon.data.forms[0].url,
        // perSecond: null
    }
}

const isPokemonDataIncludesInLocalStorage = (data: any, userName) => {
    const initialArray = data.pokemons;
    const finalArray = [];
    for (let index = 0; index < initialArray.length; index++) {
        if (initialArray.name == null || initialArray.img == null) {

            const pokemon = addPokemonToStorage(initialArray[index]);
            finalArray.push(pokemon);

        }
    }
    localStorage.setItem(userName, JSON.stringify({
        token: data.token,
        pokemons: finalArray
    }))
}

const GamePage = () => {

    // const pokemonData = pokemonArray();   

    // const pokemonData = pokemonArray();
    // console.log(pokemonData);
    // working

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
    console.log(localStorage.getItem(name || '') || '')

    // console.log(localStorage.getItem(name || ""));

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