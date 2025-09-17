import { useAppDispatch } from "@/app/hooks";
import "./Shop.css"
import { decrementByAmount } from "@/entities/balance/counterSlice";
import BerryFirstLevel from '@shared/assets/berryFirstLevel.svg?react';
import PokeballFirstLevel from '@shared/assets/pokeballFirstLevel.svg?react';
import PokeballSecondLevel from '@shared/assets/pokeballFirstLevel.svg?react';
import { setItem, type ItemNames } from "@/entities/items/model/itemSlice";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store-types";
import { useCreateItemFunc } from "@/entities/items/lib/createItem";



const shop = {
    BerryFirstLevel: { price: 1000, name: 'BerryFirstLevel'},
    PokeballFirstLevel: { price: 5000, name: 'PokeballFirstLevel'},
    PokeballSecondLevel: { price: 10000, name: 'PokeballSecondLevel'}
} as const;

type Shop = typeof shop;
type ShopKey = keyof Shop;

const GamePageShopComponent = () => {

    const name = useSelector((state: RootState) => state.auth.name);
    const userName = name as string

    const createItem = useCreateItemFunc(userName);
    const dispatch = useAppDispatch();
    
    const handleBuy = (itemKey: ShopKey) => {
        const item = shop[itemKey];
        dispatch(decrementByAmount(item.price))
        createItem(item.name);
    }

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
                            <button onClick={() => handleBuy('BerryFirstLevel')}>Купить за 1000</button>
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
                            <button onClick={() => handleBuy('PokeballFirstLevel')}>Купить за 5000</button>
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
                            <button onClick={() => handleBuy('PokeballSecondLevel')}>Купить за 10 000</button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )

}

export default GamePageShopComponent