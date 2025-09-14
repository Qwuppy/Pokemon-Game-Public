import { GardenComponent } from "../garden/Garden"
import { HuntComponent } from "../hunt/Hunt"
import { MyPokemonsListComponent } from "../myPokemonsList/PokemonsList"
import { Accordion } from "./gamePageAccordion/GamePageAccordion"





const GamePageOpenAndCloseContComponent = () => {

    return (
        <>
            <div className="container openclosecont">
                <Accordion title={'My Pokemons'}>
                    <MyPokemonsListComponent />
                </Accordion>
                <Accordion title={'Garden'}>
                    <GardenComponent />
                </Accordion>
                <Accordion title={'Hunt'}>
                    <HuntComponent />
                </Accordion>
            </div>
        </>
    )

}

export default GamePageOpenAndCloseContComponent