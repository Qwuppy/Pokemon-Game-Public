import GamePageInventoryComponent from "./GamePageContent/GamePageInventory/Inventory";
import GamePageOpenAndCloseContComponent from "./GamePageContent/GamePageOpenAndCloseCont/GamePageOpenAndCloseCont";
import GamePageShopComponent from "./GamePageContent/GamePageShop/GamePageShop";
import GamePageHeaderComponent from "./GamePageHeader/GamePageHeader";
import "./GamePageStyles.css"
import "@fontsource/inter";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { selectAuth } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { selectedPokemons, setPokemons } from "../redux/pokemonSlice";
import { array } from "zod";

const autoSetOnRender = (localStorageData, slicerData) => {

    let finalArray: any[] = [];

    if ((localStorageData.length !== slicerData.length)) {
        localStorageData.map((array, i) => {
            if (slicerData[i] === undefined) {
                finalArray = [...finalArray, ...[array]];
            }
        })
    }
    return finalArray;

}

const GamePage = () => {
    const navigate = useNavigate();
    const {name} = useAppSelector(selectAuth);
    const dispatch = useAppDispatch();
    let {pokemons} = useAppSelector(selectedPokemons);

    useEffect(() => {
        if (name === null) {
            navigate('/*');
        }
    }, []); 
    
    const userData = JSON.parse(localStorage.getItem(name || '') || '');
    const userPokemonsArray = userData.pokemons

    const arrayToSet = autoSetOnRender(userPokemonsArray, pokemons);
    if (arrayToSet[0] !== null) {

        arrayToSet.map((array) => {
            dispatch(setPokemons([{
                name: array.name,
                nickName: array.name,
                imgUrl: array.imgUrl,
                weight: array.weight,
            }]))
        })

    }


    return (
        <> 
            <div className="border GamePageBorder">
                    <GamePageHeaderComponent />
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