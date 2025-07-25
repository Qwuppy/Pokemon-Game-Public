import { LoginForm } from './AuthForm/LoginForm';
import { RegistrationForm } from './AuthForm/RegistrationForm';
import './AuthStyles.css'
import { useState } from 'react';
import "@fontsource/roboto"; 
import { Provider } from 'react-redux';
import { store } from '../redux/store';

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
                    <img src="src\img\917c8454708516e26661430e3612741748fe4608.png" id='auth-window-header-img-1' />
                    <img src="src\img\9504de00287d6021fec5e6dc795f00865f2c1006.png" id='auth-window-header-img-2' />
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