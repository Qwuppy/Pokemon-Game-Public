import type { ItemNames } from "../items/model/itemSlice";
import { getDataFromLocalStorage } from "./getLocalstorage";

interface Pokemon {
    name: string,
    nickName: string,
    imgUrl: string,
    weight: number,
    pokemonLocalId: number,
}

interface Inventory {
    name: ItemNames,
}

interface setDataProps {
    userName: string;
    token: string | null;
    pokemons: Pokemon[] | null;
    balance: number | null;
    inventory: Inventory[] | null;
}

export const setDataToLocalStorage = (props: setDataProps) => {
    console.log('props: ', props);
    const localData = getDataFromLocalStorage(props.userName);
    console.log('localData: ', localData);
    const dataToSet = {
        token: props.token ?? localData.token ?? '',
        pokemons: props.pokemons ?? localData.pokemons ?? [],
        balance: props.balance ?? localData.balance ?? 0,
        inventory: props.inventory ?? localData.inventory ?? [],
    }
    console.log('dataToSet: ', dataToSet);

    localStorage.setItem(props.userName, JSON.stringify(dataToSet))

}