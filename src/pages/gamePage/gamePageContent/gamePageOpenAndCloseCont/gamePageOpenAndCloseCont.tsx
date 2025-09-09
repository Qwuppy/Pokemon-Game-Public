import { Accordion } from "./accordion/accordion"
import { AccordionManager } from "./accordion/accordionManager"
import { GardenComponent } from "./accordionContent/garden/garden"
import { HuntComponent } from "./accordionContent/hunt/hunt"
import { MyPokemonsListComponent } from "./accordionContent/myPokemons/myPokemonsList"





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