import { useAppSelector } from "../../../../../../app/hooks";
import { selectedPokemons } from "../../../../../../entities/pokemon/model/pokemonSlice"
import { MyPokemonsComponent } from "../../../../../../widgets/myPokemonBlock/myPokemons";
import './myPokemonsList.css'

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