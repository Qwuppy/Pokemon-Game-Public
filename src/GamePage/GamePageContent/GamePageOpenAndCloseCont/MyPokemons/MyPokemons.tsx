import { useState } from "react";
import ClosedMyPokemonsContainer from "./Containers/ClosedContainer";
import OpenedMyPokemonsContainer from "./Containers/OpenedContainer";



const MyPokemonsComponent = () => {

    const [isOpen, setIsOpen] = useState(false);

    const handleClick = () => {
        setIsOpen(!isOpen);
    }

    return (
        <>
            {(isOpen == true) ? (
                <OpenedMyPokemonsContainer onClick={handleClick}/>
            ) : (
                <ClosedMyPokemonsContainer onClick={handleClick}/>
            )}
        </>
    )
}

export default MyPokemonsComponent