import { useState } from "react";
import "./MyPokemonsStyles.css"
import OpenedMyPokemonsContainer from "./Containers/openedContainer";
import ClosedMyPokemonsContainer from "./Containers/closedContainer";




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