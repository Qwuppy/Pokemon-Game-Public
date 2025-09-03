import GardenComponent from "./garden/garden"
import HuntComponent from "./hunt/hunt"
import MyPokemonsComponent from "./myPokemons/myPokemons"




const GamePageOpenAndCloseContComponent = () => {

    return (
        <>
            <div className="container openclosecont">
                <MyPokemonsComponent />
                <GardenComponent />
                <HuntComponent />
            </div>
        </>
    )

}

export default GamePageOpenAndCloseContComponent