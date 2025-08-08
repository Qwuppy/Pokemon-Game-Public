import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export const getRandomNumber = () => {
    return Math.floor(Math.random() * 20) + 1
}

export const pokemonApi = createApi({
    reducerPath: "pokemonApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://pokeapi.co/api/v2/pokemon/"
        // !!NO ID RIGHT NOW, NEED TO ADD RANDOM ID FUNC!!
    }),
    endpoints: (builder) => ({
        getPokemon: builder.query({
            query: (id) => id,
            // dont need mutation, all "mutations" will be in localstorage
        }),
    }),
});

export const { useGetPokemonQuery } = pokemonApi;