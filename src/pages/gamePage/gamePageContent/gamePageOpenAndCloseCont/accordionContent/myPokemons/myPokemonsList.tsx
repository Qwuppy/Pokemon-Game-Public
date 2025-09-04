import { selectedPokemons } from "../../../../../../entities/pokemon/model/pokemonSlice"
import { useAppSelector } from "../../../../../../xxx/hooks"
import { MyPokemonsComponent } from "./myPokemons";


export const MyPokemonsListComponent = () => {
    
    const { pokemons } = useAppSelector(selectedPokemons);

    return (
        <div className="myPokemonsList">
            {
                pokemons.map(function(pokemonDataFromArray: any) {
                    return (
                        <MyPokemonsComponent
                            key={pokemonDataFromArray.id}
                            // надо добавить pokemonDataFromArray.id
                            pokemonData={pokemonDataFromArray}
                        />
                    )
                })
            }
        </div>
    )
}