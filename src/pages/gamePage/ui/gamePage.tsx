import { useNavigate } from "react-router-dom";
import "./GamePageStyles.css"
import "@fontsource/inter";
import { useAppSelector } from "@/app/hooks";
import { selectAuth } from "@/entities/user/model/authSlice";
import { useEffect } from "react";
import GamePageInventoryComponent from "@/widgets/inventory(empty_now)/Inventory";
import GamePageOpenAndCloseContComponent from "@/widgets/accordion/Accordion";
import GamePageShopComponent from "@/features/shop/Shop";
import GamePageHeaderComponent from "@/widgets/gamePageHeader/gamePageHeader";


const GamePage = () => {
    const navigate = useNavigate();
    const {name} = useAppSelector(selectAuth);

    useEffect(() => {
        if (name === null) {
            navigate('/*');
        } 
    }, []); 


    return (
        <> 
            <div className="border GamePageBorder">
                    <GamePageHeaderComponent />
                <div className="container content">
                    <GamePageInventoryComponent />
                    <GamePageOpenAndCloseContComponent />
                    <GamePageShopComponent />
                </div>
            </div>
        </>
    )

}

export default GamePage