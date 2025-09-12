import { useSelector } from "react-redux"
import PokemonImg from '../../shared/assets/pokemon.svg?react'
import ClickerImg from '../../shared/assets/clicker.svg?react';
import CurrensyImg from '../../shared/assets/currency.svg?react';
import type { RootState } from "../../app/store";

const GamePageHeaderComponent = () => {

    const count = useSelector((state: RootState) => state.counter.balance)
    const weight = useSelector((state: RootState) => state.counter.weight)

    return (
        <>
            <div className="container header">
                <div className="imgBlock">
                    <PokemonImg />
                    <ClickerImg />
                </div>
                <div className="balance">
                    <div className="img">
                        <CurrensyImg />
                    </div>
                    <div className="count">
                        <p className="yellow-text-with-blue-border">{count} ({weight * 10} per 1s)</p>
                    </div>
                </div>
            </div>

        </>
    )
}

export default GamePageHeaderComponent
