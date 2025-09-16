import { getDataFromLocalStorage } from "./getLocalstorage";

interface Pokemon {
    name: string,
    nickName: string,
    imgUrl: string,
    weight: number,
    pokemonLocalId: number,
}

interface setDataProps {
    userName: string;
    token: string | null;
    pokemons: Pokemon[] | null;
    balance: number | null;
    // inventory: ;
}

export const setDataToLocalStorage = (props: setDataProps) => {

    const localData = getDataFromLocalStorage(props.userName);

    const dataToSet = {
        token: props.token ?? localData.token ?? '',
        pokemons: props.pokemons ?? localData.pokemons ?? [],
        balance: props.balance ?? localData.balance ?? 0,
    }


    localStorage.setItem(props.userName, JSON.stringify(dataToSet))

}