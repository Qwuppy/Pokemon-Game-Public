import { LoginForm } from './AuthForm/LoginForm';
import { RegistrationForm } from './AuthForm/RegistrationForm';
import './AuthStyles.css'
import { useState } from 'react';
import "@fontsource/roboto"; 

const Auth = () => {

    const [isRegistering, setIsRegistering] = useState(true);

    const chooseSignIn = () => {
        setIsRegistering(true);
    };

    const chooseSignUp = () => {
        setIsRegistering(false);
    };

    return (
        <div className="auth-window">
            <div className='header'>
                <div className="img">
                    <img src="src\img\917c8454708516e26661430e3612741748fe4608.png" id='auth-window-header-img-1' />
                    <img src="src\img\9504de00287d6021fec5e6dc795f00865f2c1006.png" id='auth-window-header-img-2' />
                </div>
            </div>
            <div className="spacearea">
                <div className="formarea">
                    <div className="buttons">
                        <div className={isRegistering ? 'notActiveButton' : 'activeButton'}>
                            <button 
                                style={{width: "47px"}}
                                onClick={chooseSignUp} 
                                id='buttonSignUp'>Sign up</button>
                        </div>
                        <div className={isRegistering ? 'activeButton' : 'notActiveButton'}>
                            <button 
                                style={{width: "42px"}}
                                onClick={chooseSignIn} 
                                id='buttonSignIn'>Sign in</button>
                        </div>
                    </div>
                    <div className='form'>
                        {isRegistering ? <LoginForm /> : <RegistrationForm />}
                    </div>
                </div>
            </div>
        </div>
    )

}

export default Auth