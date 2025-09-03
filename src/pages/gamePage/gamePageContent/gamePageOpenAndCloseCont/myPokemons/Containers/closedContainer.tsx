import Chevrondown from '../../../../../../shared/assets/chevronDown.svg?react';


const ClosedMyPokemonsContainer = ({onClick}: any) => {



    return (
        <div className="container box-shadow my-pokemons" style={{ height: '60px'}}>
            <div className="header" >
                <div className="text">
                    <p className="yellow-text-with-blue-border">My Pokemons</p>
                </div>
                <div className="openArrow" onClick={onClick}>
                    <button ></button>
                    <Chevrondown />
                </div>
            </div>
        </div>
    )
}

export default ClosedMyPokemonsContainer;