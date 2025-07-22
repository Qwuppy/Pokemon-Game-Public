import "./GamePageStyles.css"
import "@fontsource/inter";

const GamePage = () => {

    return (
        <> 
            <div className="border GamePageBorder">
                <div className="container header">
                    <div className="imgBlock">
                        <img src="src\img\917c8454708516e26661430e3612741748fe4608.png" id='auth-window-header-img-1' />
                        <img src="src\img\9504de00287d6021fec5e6dc795f00865f2c1006.png" id='auth-window-header-img-2' />
                    </div>
                    <div className="balance">
                        <div className="img">
                            <img src="src\img\a4d8050ffc856054173b9be93a4b1335564f53c1.png" alt="" />
                        </div>
                        <div className="count">
                            <p className="yellow-text-with-blue-border">Any count</p>
                        </div>
                    </div>
                </div>
                <div className="container inventory">
                    <div className="container header">
                        <p className="yellow-text-with-blue-border">Inventory</p>
                    </div>
                    <div className="container inventory-area">

                    </div>
                </div>
                <div className="container my-pokemons">
                    <div className="text">
                        <p className="yellow-text-with-blue-border">My Pokemons</p>
                    </div>
                    <div className="openArrow">
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14 19.9745L22.2378 11.7378L19.7622 9.26217L14 15.0255L8.23782 9.26217L5.76215 11.7378L14 19.9745Z" fill="#365FAC"/>
                        </svg>
                    </div>
                </div>
                <div className="container garden">
                    <div className="text">
                        <p className="yellow-text-with-blue-border">Garden</p>
                    </div>
                    <div className="openArrow">
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14 19.9745L22.2378 11.7378L19.7622 9.26217L14 15.0255L8.23782 9.26217L5.76215 11.7378L14 19.9745Z" fill="#365FAC"/>
                        </svg>
                    </div>
                </div>
                <div className="container hunt">
                    <div className="text">
                        <p className="yellow-text-with-blue-border">Hunt</p>
                    </div>
                    <div className="openArrow">
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14 19.9745L22.2378 11.7378L19.7622 9.26217L14 15.0255L8.23782 9.26217L5.76215 11.7378L14 19.9745Z" fill="#365FAC"/>
                        </svg>
                    </div>
                </div>
                <div className="container shop">

                </div>
            </div>
        </>
    )

}

export default GamePage