import { useState } from "react";
import Settings from '../../../../../../shared/assets/setting.svg?react';
import './myPokemons.css'
import { PokemonWindowComponent } from "./modalWindow/pokemonModalWindow";

interface PokemonProps {
    pokemonData: {
        name: string;
        nickName: string
        imgUrl: string;
        weight: number;
    }
}

export const MyPokemonsComponent = ({pokemonData}: PokemonProps) => {

    const [modalOpen, setModalOpen] = useState(false);

    const closeModal = () => {
        setModalOpen(false);
    }

    return (
        <div className="pokemonBlock example">
            <div className="pokemonHeader">
                <p className="pokemonNickName">{pokemonData.nickName}</p>
                <Settings className="settings" onClick={() => setModalOpen(true)}/>
                { 
                    modalOpen && (<PokemonWindowComponent onClick={() => closeModal()} pokemonData={pokemonData}/>)
                }
            </div>
            <div className="pokemonSprite">
                <img src={pokemonData.imgUrl} alt="" />
            </div>
            <div className="pokemonWeight">
                <p className="text">Вес</p>
                <p className="value">{pokemonData.weight} кг</p>
            </div>
            <div className="pokemonPerSecond">
                <p className="text">Денег/сек</p>
                <p className="value">{pokemonData.weight * 10}</p>
            </div>
        </div>
    )
}