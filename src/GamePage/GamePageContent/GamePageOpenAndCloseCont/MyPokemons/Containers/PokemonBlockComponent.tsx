interface PokemonProps {
    pokemonData: {
        name: string;
        imgUrl: string;
        weight: number;
    }
}

export const PokemonBlockComponent = ({pokemonData}: PokemonProps) => {
    
    return (
        <div className="pokemonBlock example">
            <div className="pokemonHeader">
                <p className="pokemonNickName">{pokemonData.name}</p>
                <img src="src\img\settings.png" alt="" className="settings"/>
            </div>
            <div className="pokemonSprite">
                <img src={pokemonData.imgUrl} alt="" />
            </div>
            <div className="pokemonWeight">
                <p className="text">Вес</p>
                <p className="value">{pokemonData.weight} кг</p>
            </div>
            <div className="pokemonPerSecond">
                <p className="text">Денег/сек</p>
                <p className="value">{pokemonData.weight * 10}</p>
            </div>
        </div>
    )


}