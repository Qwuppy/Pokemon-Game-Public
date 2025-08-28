import { useState } from "react";
import "./MyPokemonsStyles.css"
import OpenedMyPokemonsContainer from "./Containers/OpenedContainer";
import ClosedMyPokemonsContainer from "./Containers/ClosedContainer";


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