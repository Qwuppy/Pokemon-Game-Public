import type { RootState } from "../../redux/store"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import { decrement, increment, autoIncrementByAmount } from "../../redux/counterSlice"
import { useEffect, useRef } from "react"
import { useAppSelector } from "../../redux/hooks"
import { selectAuth } from "../../redux/authSlice"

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
            // dispatch(autoIncrementByAmount(100));
            dispatch(autoIncrementByAmount(weightRef.current * 10));
        }, 2000);
        return () => clearInterval(balanceCount);
    }, [dispatch]);

    return (
        <>
            <div className="container header">
                <div className="imgBlock">
                    <img src="src\img\917c8454708516e26661430e3612741748fe4608.png" id='auth-window-header-img-1' />
                    <img src="src\img\9504de00287d6021fec5e6dc795f00865f2c1006.png" id='auth-window-header-img-2' />
                </div>
                <div className="balance">
                    <button onClick={() => dispatch(increment())}>+ 200</button>
                    <button onClick={() => dispatch(decrement())}>- 200</button>
                    <div className="img">
                        <img src="src\img\a4d8050ffc856054173b9be93a4b1335564f53c1.png" alt="" />
                    </div>
                    <div className="count">
                        <p className="yellow-text-with-blue-border">{count} ({weightRef.current * 10} per 2s)</p>
                    </div>
                </div>
            </div>

        </>
    )
}

export default GamePageHeaderComponent
