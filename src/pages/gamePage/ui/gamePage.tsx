import "./GamePageStyles.css"
import "@fontsource/inter";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { selectAuth } from "../../../entities/user/authSlice";
import { selectedPokemons, setPokemons } from "../../../entities/pokemon/model/pokemonSlice";
import GamePageInventoryComponent from "../gamePageContent/gamePageInventory/Inventory";
import GamePageShopComponent from "../gamePageContent/gamePageShop/gamePageShop";
import GamePageOpenAndCloseContComponent from "../gamePageContent/gamePageOpenAndCloseCont/gamePageOpenAndCloseCont";
import GamePageHeaderComponent from "../../../widgets/gamePageHeader/gamePageHeader";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { tickThunk } from "../../../entities/balance/counterSlice";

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
        } else {
            const interval = setInterval(() => {
                dispatch(tickThunk())
            }, 1000)

            return () => clearInterval(interval);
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