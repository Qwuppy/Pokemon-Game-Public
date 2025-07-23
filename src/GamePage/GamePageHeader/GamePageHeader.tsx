

const GamePageHeaderComponent = () => {
    return (
        <>
            <div className="container header">
                <div className="imgBlock">
                    <img src="src\img\917c8454708516e26661430e3612741748fe4608.png" id='auth-window-header-img-1' />
                    <img src="src\img\9504de00287d6021fec5e6dc795f00865f2c1006.png" id='auth-window-header-img-2' />
                </div>
                <div className="balance">
                    <button>+ Any</button>
                    <button>- Any</button>
                    <button>Start AutoCounter</button>
                    <button>Stop AutoCounter</button>
                    <div className="img">
                        <img src="src\img\a4d8050ffc856054173b9be93a4b1335564f53c1.png" alt="" />
                    </div>
                    <div className="count">
                        <p className="yellow-text-with-blue-border">AutoCounter</p>
                    </div>
                </div>
            </div>

        </>
    )
}

export default GamePageHeaderComponent
