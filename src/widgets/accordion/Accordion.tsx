import { GardenComponent } from "../garden/Garden"
import { HuntComponent } from "../hunt/Hunt"
import { MyPokemonsListComponent } from "../myPokemonsList/PokemonsList"
import { Accordion } from "./accordionContent/Accordion"
import { AccordionManager } from "./accordionContent/AccordionManager"




const GamePageOpenAndCloseContComponent = () => {

    return (
        <>
            <div className="container openclosecont">
                <AccordionManager>
                    <Accordion title='My Pokemons'>
                        <MyPokemonsListComponent />
                    </Accordion>
                    <Accordion title='Garden'>
                        <GardenComponent />
                    </Accordion>
                    <Accordion title='Hunt'>
                        <HuntComponent />
                    </Accordion>
                </AccordionManager>
            </div>
        </>
    )

}

export default GamePageOpenAndCloseContComponent