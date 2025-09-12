import './AuthStyles.css'
import { useState } from 'react';
import "@fontsource/roboto"; 
import { Provider } from 'react-redux';
import { store } from '../../../app/store';
import PokemonImg from '../../../shared/assets/pokemon.svg?react';
import ClickerImg from '../../../shared/assets/clicker.svg?react';
import { LoginForm } from '../../../entities/authForm/login/LoginForm';
import { RegistrationForm } from '../../../entities/authForm/register/RegistrationForm';

export enum TabsType {
    Login = 'login',
    Registration = 'registration'
}

const AuthPage = () => {

    const [isRegistering, setIsRegistering] = useState({
        form: <Provider store={store}><LoginForm /></Provider>,
        stringForm: "login"
    });

    const chooseForm = (params: TabsType) => {
        
        if (params == 'login') {
            setIsRegistering({
                form: <Provider store={store}><LoginForm /></Provider>,
                stringForm: "login"
            });
        } else if (params == 'registration') {
            setIsRegistering({
                form: <Provider store={store}><RegistrationForm /></Provider>,
                stringForm: "registration"
            });
        }
    };

    return (
        <div className="auth-window">
            <div className='header'>
                <div className="img">
                    <PokemonImg />
                    <ClickerImg />
                </div>
            </div>
            <div className="spacearea">
                <div className="formarea">
                    <div className="buttons">
                        <div className={(isRegistering.stringForm == 'login') ? 'notActiveButton' : 'activeButton'}>
                            <button 
                                style={{width: "47px"}}
                                onClick={() => chooseForm(TabsType.Registration)} 
                                id='buttonSignUp'>
                                    Sign up
                            </button>
                        </div>
                        <div className={(isRegistering.stringForm == 'registration') ? 'notActiveButton' : 'activeButton'}>
                            <button 
                                style={{width: "42px"}}
                                onClick={() => chooseForm(TabsType.Login)}
                                id='buttonSignIn'>
                                    Sign in
                            </button>
                        </div>
                    </div>
                    <div className='form'>
                        {isRegistering.form}
                    </div>
                </div>
            </div>
        </div>
    )

}

export default AuthPage