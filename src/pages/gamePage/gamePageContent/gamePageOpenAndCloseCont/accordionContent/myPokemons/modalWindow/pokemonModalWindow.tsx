import "./ModalWindowStyles.css"
import CloseButton from '../../../../../../../shared/assets/Close.svg?react'

export const PokemonWindowComponent = ({onClick, pokemonData}: any) => {
    return (
        <>
            <div className="pokemonModalWindow">
                <div className="pokemonModalWindowHeader "> 
                    <h5>Управление покемоном {pokemonData.nickName}</h5>
                    <CloseButton className='img'onClick={onClick}/>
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