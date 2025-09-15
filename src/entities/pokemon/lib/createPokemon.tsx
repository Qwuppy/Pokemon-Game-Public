import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/app/hooks";
import { useGetPokemonQuery } from "../api/pokemonApi";
import { setPokemons } from "../model/pokemonSlice";
import { setWeight } from "@/entities/balance/counterSlice";
import { setUser } from "@/entities/user/model/authSlice";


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
    const navigate = useNavigate();

    const [id, setId] = useState<string | null>(null);
    const [needNavigate, setNeedNavigate] = useState(false);

    const response = useGetPokemonQuery(id!, {skip: !id});

    const create = async (isNeedToNavigate: boolean) => {

        setNeedNavigate(isNeedToNavigate);

        const randomId = (Math.floor(Math.random() * 20) + 1).toString();

        setId(randomId);

    }

    useEffect(() => {
        if (response.isSuccess) {
            const pokemonData = {name: response.data.forms[0].name, imgUrl: response.data.sprites.front_default}

            setPokemonDataToLocalStorage(userName, pokemonData);

            dispatch(setWeight(`${userName}`));

            if (needNavigate == true) {
                dispatch(setUser({
                    name: userName,
                    // token: token
                }))
                navigate('/GamePage', {replace:false});
            } else {
                dispatch(setPokemons([{
                    name: pokemonData.name,
                    nickName: pokemonData.name,
                    imgUrl: pokemonData.imgUrl,
                    weight: 1,
                }]))
            }
        }
    }, [response.isSuccess])

    return {create, response }
}
