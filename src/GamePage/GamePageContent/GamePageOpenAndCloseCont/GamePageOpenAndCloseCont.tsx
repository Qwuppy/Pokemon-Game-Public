import GardenComponent from "./Garden/Garden"
import HuntComponent from "./Hunt/Hunt"
import MyPokemonsComponent from "./MyPokemons/MyPokemons"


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