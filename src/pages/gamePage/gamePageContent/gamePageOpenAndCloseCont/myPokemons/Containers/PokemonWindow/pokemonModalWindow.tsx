import "./ModalWindowStyles.css"

export const PokemonWindowComponent = ({onClick, pokemonData}: any) => {
    return (
        <>
            <div className="pokemonModalWindow">
                <div className="pokemonModalWindowHeader "> 
                    <h5>Управление покемоном {pokemonData.nickName}</h5>
                    <img src="src\img\CloseImgForModalWindow.png" alt="" onClick={onClick}/>
                </div>
                <div className="content">
                    {/* othercomponent */}
                </div>
                <div className="footer">
                    <button onClick={onClick}>Закрыть</button>
                </div>
            </div>
        </>
    )

}