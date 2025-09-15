import type { Middleware } from "@reduxjs/toolkit";
import { tickThunk } from "@/entities/balance/counterSlice";
import { setPokemons } from "@/entities/pokemon/model/pokemonSlice";
import type { RootState } from "../store-types";


const getPokemonDataByUserName = (userName: string | null) => {

    if (!userName) return [];

    const userData = JSON.parse(
        localStorage.getItem(userName || '') 
        || ''
    )

    return (userData.pokemons)

}

let interval: NodeJS.Timeout | null = null;

export const middlewareCastom: Middleware<{}, RootState> = 
    (store) => (next) => (action: unknown) => {

    const typedAction = action as { type: string }
    const state = store.getState()

    if (typedAction.type === 'auth/setUser') {
        
        const { payload } = action as { type: string; payload: { name: string; token: string }}
        const userName = payload.name;  
        const pokemonArray = getPokemonDataByUserName(userName);
        console.log(pokemonArray);

        if (pokemonArray.length > 0) {
            store.dispatch(setPokemons(pokemonArray.map(pokemon => ({
                name: pokemon.name,
                nickName: pokemon.name,
                imgUrl: pokemon.imgUrl,
                weight: pokemon.weight,
            }))))
        }

        if (!interval) {
            interval = setInterval(() => {
                store.dispatch(tickThunk() as any)
            }, 1000)
        } 
    } 

    return next(action);
}