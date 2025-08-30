import { selectAuth } from "../../../../../redux/authSlice";
import { useAppSelector } from "../../../../../redux/hooks";
import { selectedPokemons } from "../../../../../redux/pokemonSlice";
import { PokemonBlockComponent } from "./PokemonBlockComponent";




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
                    <img src="src\img\arrowUp.png" alt="" />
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