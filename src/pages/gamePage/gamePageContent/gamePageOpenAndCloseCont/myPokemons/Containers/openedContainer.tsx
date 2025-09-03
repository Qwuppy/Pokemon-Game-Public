import { selectedPokemons } from "../../../../../../entities/pokemon/model/pokemonSlice";
import { useAppSelector } from "../../../../../../xxx/hooks";
import { PokemonBlockComponent } from "./pokemonBlockComponent";
import ChevronUp from '../../../../../../shared/assets/chevronUp.svg?react';
import Chevrondown from '../../../../../../shared/assets/chevronDown.svg?react';





const OpenedMyPokemonsContainer = ({onClick}: any) => {

    const {pokemons} = useAppSelector(selectedPokemons);

    return (

        <div className="container box-shadow my-pokemons" style={{ minHeight: '300px'}}>
            <div className="header">
                <div className="text">
                    <p className="yellow-text-with-blue-border">My Pokemons</p>
                </div>
                <div className="openArrow" onClick={onClick}>
                    <button></button>
                    <ChevronUp />
                </div>
            </div>
            <div className="itemsArea">
                {
                    pokemons.map(function(pokemonDataFromArray: any) {
                        return (
                            <PokemonBlockComponent
                                key={pokemonDataFromArray.id}
                                // надо добавить pokemonDataFromArray.id
                                pokemonData={pokemonDataFromArray}
                            />
                        )
                    })
                }
                
            </div>
        </div>

    )

}

export default OpenedMyPokemonsContainer;