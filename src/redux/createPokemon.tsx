import { useEffect, useState } from "react";
import { useGetPokemonQuery } from "./pokemonApi"
import { useAppDispatch } from "./hooks";
import { setPokemons } from "./pokemonSlice";
import { useNavigate } from "react-router-dom";
import { setWeight } from "./weightSlice";

const setPokemonDataToLocalStorage = (userName: string, pokemonData: any) => {

    const userData = JSON.parse(localStorage.getItem(userName || '') || '');
    const userToken = userData.token.access_token
    const userPokemonsArray = userData.pokemons
    if (userPokemonsArray == null) {
        localStorage.setItem(userName, JSON.stringify({
            token: userToken,
            pokemons: [
                {
                    name: pokemonData.name,
                    imgUrl: pokemonData.url,
                    weight: 1
                }
            ]
        }))
        // console.log(localStorage.getItem(userName || '') || '')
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
            const pokemonData = response.data.forms[0]
            dispatch(setPokemons([{
                id: id,
                name: pokemonData.name,
                imgUrl: pokemonData.url,
            }]))
            setPokemonDataToLocalStorage(userName, pokemonData);
            dispatch(setWeight(`${userName}`));

            if (needNavigate == true) {
                navigate('/GamePage', {replace:false});
            }
        }
    }, [response.isSuccess])

    return {create, response }
}
