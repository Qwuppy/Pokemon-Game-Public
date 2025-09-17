import { useEffect, useRef, useState } from "react";
import { useAppDispatch } from "@/app/hooks";
import { useGetPokemonQuery } from "../api/pokemonApi";
import { setPokemons } from "../model/pokemonSlice";
import { setWeight } from "@/entities/balance/counterSlice";
import { getDataFromLocalStorage } from "@/entities/localstorage/getLocalstorage";
import { setDataToLocalStorage } from "@/entities/localstorage/setLocalStorage";


const setPokemonDataToLocalStorage = (userName: string, pokemonData: any) => {

    const userLocalData = getDataFromLocalStorage(userName);

    if (userLocalData.pokemons == null) {
        setDataToLocalStorage({
            userName: userName,
            token: null,
            pokemons: [
                {
                    pokemonLocalId: 0,
                    name: pokemonData.name,
                    nickName: pokemonData.name,
                    imgUrl: pokemonData.imgUrl,
                    weight: 1,
                }
            ],
            balance: null,
            inventory: null
        })
    } else {
        const pokemonDataToSet = [...userLocalData.pokemons, ...[{
            pokemonLocalId: userLocalData.pokemons.length,
            name: pokemonData.name,
            nickName: pokemonData.name,
            imgUrl: pokemonData.imgUrl,
            weight: 1,
        }]]

        setDataToLocalStorage({
            userName: userName,
            token: null,
            pokemons: pokemonDataToSet,
            balance: null,
            inventory: null
        })

    }

}

export const useCreatePokemonFunc = (userName: string) => {
    const dispatch = useAppDispatch();
  
    const [id, setId] = useState<string | null>(null);
  
    const resolveRef = useRef<(() => void) | null>(null);
  
    const response = useGetPokemonQuery(id!, { skip: !id });
  
    const create = async () => {
        const randomId = (Math.floor(Math.random() * 20) + 1).toString();
        setId(randomId);
    
        return new Promise<void>((resolve) => {
            resolveRef.current = resolve;
        });
    }
  
    useEffect(() => {

        if (response.isSuccess) {
            const pokemonData = {
                name: response.data.forms[0].name,
                imgUrl: response.data.sprites.front_default
            };
    
            setPokemonDataToLocalStorage(userName, pokemonData);
    
            dispatch(setWeight(userName));
            dispatch(setPokemons([{
                name: pokemonData.name,
                nickName: pokemonData.name,
                imgUrl: pokemonData.imgUrl,
                weight: 1,
            }]));
    
            if (resolveRef.current) {
                resolveRef.current();
                resolveRef.current = null;
            }
        }
    }, [response.isSuccess]);
  
    return { create, response };
}