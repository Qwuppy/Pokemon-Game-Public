import { useNavigate } from "react-router-dom";
import "./GamePageStyles.css"
import "@fontsource/inter";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { selectAuth } from "@/entities/user/model/authSlice";
import { selectedPokemons, setPokemons } from "@/entities/pokemon/model/pokemonSlice";
import { useEffect } from "react";
import { tickThunk } from "@/entities/balance/counterSlice";
import GamePageHeaderComponent from "@/widgets/gamePageHeader/GamePageHeader";
import GamePageInventoryComponent from "@/widgets/inventory(empty_now)/Inventory";
import GamePageOpenAndCloseContComponent from "@/widgets/accordion/Accordion";
import GamePageShopComponent from "@/features/shop/Shop";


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