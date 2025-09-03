
import { decrementByAmount } from "../../../../entities/balance/counterSlice";
import { useAppDispatch } from "../../../../xxx/hooks";
import "./GamePageShopStyles.css"
import BerryFirstLevel from '../../../../shared/assets/berryFirstLevel.svg?react';
import PokeballFirstLevel from '../../../../shared/assets/pokeballFirstLevel.svg?react';
import PokeballSecondLevel from '../../../../shared/assets/pokeballFirstLevel.svg?react';


const GamePageShopComponent = () => {

    const dispatch = useAppDispatch();
    
    return (
        <div className="container shop">
            <div className="header" id="shopHeader">
                <p className="yellow-text-with-blue-border">Shop</p>
            </div>
            <div className="shopContent">
                <input type="text" className="shopFilters" placeholder="IsNeedToAddFilters" />
                <div className="shopBuyMenu">
                    <div className="shopProduct">
                        <div className="productInfo">
                            <div className="img">
                                <BerryFirstLevel />
                            </div>
                            <div className="text">
                                <p className="productName">Ягода 1 уровня</p>
                                <p className="productDescription">Накорми ей покемона для увеличения веса на 0.1 кг</p>
                            </div>
                        </div>
                        <div className="productButton">
                            <button onClick={() => dispatch(decrementByAmount(1000))}>Купить за 1000</button>
                        </div>
                    </div>
                    <div className="shopProduct">
                        <div className="productInfo">
                            <div className="img">
                                <PokeballFirstLevel/>
                            </div>
                            <div className="text">
                                <p className="productName">Покеболл 1 уровня</p>
                                <p className="productDescription">Во время охоты ловит покемона с шансом 7%</p>
                            </div>
                        </div>
                        <div className="productButton">
                            <button onClick={() => dispatch(decrementByAmount(5000))}>Купить за 5000</button>
                        </div>
                    </div>
                    <div className="shopProduct">
                        <div className="productInfo">
                            <div className="img">
                                <PokeballSecondLevel/>
                            </div>
                            <div className="text">
                                <p className="productName">Покеболл 2 уровня</p>
                                <p className="productDescription">Во время охоты ловит покемона с шансом 15%</p>
                            </div>
                        </div>
                        <div className="productButton">
                            <button onClick={() => dispatch(decrementByAmount(10000))}>Купить за 10 000</button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )

}

export default GamePageShopComponent