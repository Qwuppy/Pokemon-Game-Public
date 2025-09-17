import { createListenerMiddleware } from "@reduxjs/toolkit";
import { setBalance, setWeight, tickThunk } from "@/entities/balance/counterSlice";
import { renderPokemons, type PokemonData } from "@/entities/pokemon/model/pokemonSlice";
import type { RootState } from "../store-types";
import { setUser } from "@/entities/user/model/authSlice";
import { getDataFromLocalStorage } from "@/entities/localstorage/getLocalstorage";
import { renderItems } from "@/entities/items/model/itemSlice";

const listenerMiddleware = createListenerMiddleware<RootState>()

listenerMiddleware.startListening({
    actionCreator: setUser,
    effect: async (action, listener) => {

        await listener.delay(0);

        const { name: userName } = action.payload
        const stringTypeUserName = userName as string

        const data = getDataFromLocalStorage(stringTypeUserName);

        if (data.pokemons.length > 0) {
            listener.dispatch(renderPokemons(data.pokemons.map((pokemon: PokemonData) => ({
                name: pokemon.name,
                nickName: pokemon.name,
                imgUrl: pokemon.imgUrl,
                weight: pokemon.weight,
            }))))
        }
        if (data.inventory.length > 0) {
            listener.dispatch(renderItems(data.inventory));
        }

        listener.dispatch(setWeight(`${userName}`));
        listener.dispatch(setBalance(`${userName}`));
        listener.cancelActiveListeners();

        await listener.delay(1000)
        while(true) {
            listener.dispatch(tickThunk());
            await listener.delay(1000);
        }


    }
})

export const middlewareCastom = listenerMiddleware.middleware