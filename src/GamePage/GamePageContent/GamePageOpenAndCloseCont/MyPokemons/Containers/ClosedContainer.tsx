


const ClosedMyPokemonsContainer = ({onClick}: any) => {



    return (
        <div className="container box-shadow my-pokemons" style={{ height: '60px'}}>
            <div className="header" >
                <div className="text">
                    <p className="yellow-text-with-blue-border">My Pokemons</p>
                </div>
                <div className="openArrow" onClick={onClick}>
                    <button ></button>
                    <img src="src\img\arrowDown.png" alt="" />
                </div>
            </div>
        </div>
    )
}

export default ClosedMyPokemonsContainer;