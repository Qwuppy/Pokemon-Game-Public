import Chevrondown from '../../../../../shared/assets/chevronDown.svg?react';

const GardenComponent = () => {

    return (
        <div className="container box-shadow garden">
            <div className="header">
                <div className="text">
                    <p className="yellow-text-with-blue-border">Garden</p>
                </div>
                <div className="openArrow">
                    <button></button>
                    <Chevrondown />
                </div>
            </div>
        </div>
    )

}

export default GardenComponent