

const OpenedMyPokemonsContainer = ({onClick}: any) => {

    return (

        <div className="container closedContainer my-pokemons">
            <div className="text">
                <p className="yellow-text-with-blue-border">My Pokemons (Open)</p>
            </div>
            <div className="openArrow" onClick={onClick}>
                <button ></button>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 19.9745L22.2378 11.7378L19.7622 9.26217L14 15.0255L8.23782 9.26217L5.76215 11.7378L14 19.9745Z" fill="#365FAC"/>
                </svg>
            </div>
        </div>

    )

}

export default OpenedMyPokemonsContainer;