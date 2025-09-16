import { useEffect, useRef, useState } from "react";
import { useAppDispatch } from "@/app/hooks";
import { useGetPokemonQuery } from "../api/pokemonApi";
import { setPokemons } from "../model/pokemonSlice";
import { setWeight } from "@/entities/balance/counterSlice";


const setPokemonDataToLocalStorage = (userName: string, pokemonData: any) => {

    const userData = JSON.parse(localStorage.getItem(userName || '') || '');
    const userToken = userData.token.access_token
    const userPokemonsArray = userData.pokemons

    if (userPokemonsArray == null) {
        localStorage.setItem(userName, JSON.stringify({
            token: userToken,
            pokemons: [
                {
                    pokemonLocalId: 0,
                    name: pokemonData.name,
                    nickName: pokemonData.name,
                    imgUrl: pokemonData.imgUrl,
                    weight: 1,
                }
            ]
        }))
    } else {
        const localStoragePokemonsDataLength = userPokemonsArray.length
        const pokemonDataToSet = [...userPokemonsArray, ...[{
            pokemonLocalId: localStoragePokemonsDataLength,
            name: pokemonData.name,
            nickName: pokemonData.name,
            imgUrl: pokemonData.imgUrl,
            weight: 1,
        }]]

        localStorage.setItem(userName, JSON.stringify({
            token: userToken,
            pokemons: pokemonDataToSet
        }))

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
    
            console.log(localStorage.getItem(userName));
    
            if (resolveRef.current) {
                resolveRef.current();
                resolveRef.current = null;
            }
        }
    }, [response.isSuccess]);
  
    return { create, response };
}