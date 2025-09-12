import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import { useEffect, useRef } from "react"
import PokemonImg from '../../shared/assets/pokemon.svg?react'
import ClickerImg from '../../shared/assets/clicker.svg?react';
import CurrensyImg from '../../shared/assets/currency.svg?react';
import { selectAuth } from "../../entities/user/authSlice"
import { autoIncrementByAmount } from "../../entities/balance/counterSlice"
import type { RootState } from "../../app/store";
import { useAppSelector } from "../../app/hooks";

const GamePageHeaderComponent = () => {

    const count = useSelector((state: RootState) => state.counter.value)
    const dispatch = useDispatch()
    const { name } = useAppSelector(selectAuth);
    const weight = useSelector((state: RootState) => state.weight.value)
    const weightRef = useRef(weight)

    useEffect(() => {
        weightRef.current = weight
    }, [weight]);

    

    useEffect(() => {
        const balanceCount = setInterval(() => {
            dispatch(autoIncrementByAmount(weightRef.current * 10));
        }, 1000);
        return () => clearInterval(balanceCount);
    }, [dispatch]);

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
                        <p className="yellow-text-with-blue-border">{count} ({weightRef.current * 10} per 1s)</p>
                    </div>
                </div>
            </div>

        </>
    )
}

export default GamePageHeaderComponent
