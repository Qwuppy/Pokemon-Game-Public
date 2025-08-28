

const OpenedMyPokemonsContainer = ({onClick}: any) => {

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
                <div className="pokemonBlock example">
                    <div className="pokemonHeader">
                        <p className="pokemonNickName">NickName</p>
                        <img src="src\img\settings.png" alt="" className="settings"/>
                    </div>
                    <div className="pokemonSprite">
                        <img src="src\img\exampleSprite.png" alt="" />
                    </div>
                    <div className="pokemonWeight">
                        <p className="text">Вес</p>
                        <p className="value">12 кг</p>
                    </div>
                    <div className="pokemonPerSecond">
                        <p className="text">Денег/сек</p>
                        <p className="value">1.1</p>
                    </div>
                </div>
            </div>
        </div>

    )

}

export default OpenedMyPokemonsContainer;