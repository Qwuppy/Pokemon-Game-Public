import {useForm, type SubmitHandler} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import "@fontsource/roboto"; 
import './AuthForm.css'
import { InputLoginComponent } from './InputsFolder/InputLogin';
import { InputPasswordComponent } from './InputsFolder/InputPassword';
import { useNavigate } from 'react-router-dom';
import { useLoginUserMutation } from '../../redux/authApi';
import { useAppDispatch } from '../../redux/hooks';
import { setUser } from '../../redux/authSlice';
import { getRandomNumber } from '../../redux/pokemonApi';


const loginSchema = z.object({
    login: z.string()
    .min(4, {message: "Login must be at least 4 characters long"})
    .max(16, {message: "Login must be maximum 16 characters long"})
    .refine(
        (value) => /^[a-zA-Z0-9!@#$%^&?*]+$/.test(value), {
            message: "The login can only contain Latin characters and numbers"
        }
    ),

    password: z.string()
    .min(8, {message: "Password must be at least 8 characters long"})
    .max(24, {message: "Password must be maximum 24 characters long"})
    .refine(
        (value) => /^[a-zA-Z0-9!@#$%^&?*]+$/.test(value), {
            message: "The password can only contain Latin characters, numbers and special characters (!, $ and etc)"
        }
    )
})

type FormFields = z.infer<typeof loginSchema>

const isLoginIncludesInLocalStorage = (args: {userName: string, response: object}) => {
    try {
        const user = JSON.parse(localStorage.getItem(args.userName) || '');
        
        return user;
    } catch (error) {


        localStorage.setItem(args.userName, JSON.stringify({
            token: args.response,
            pokemons: [
                {
                    name: null,
                    id: getRandomNumber(),
                    img: null,
                    // perSecond: null
                }
            ]
        }))
        

        const user = JSON.parse(localStorage.getItem(args.userName) || '');
        return user;
    }
}

export const LoginForm = () => {
    const [
        loginUser, 
        {
            data: loginData, 
            isSuccess: isLoginSucces, 
            isError: isLoginError, 
            error: loginError,
        },
    ] = useLoginUserMutation();
    
    const navigate = useNavigate();

    const dispatch = useAppDispatch();

    const handleLogin = async (userName: any, password: any) => {

        const response = await loginUser({ 
            companyName: `${userName}Company`,
            userName, 
            email: `${userName}@gmail.com`,
            password
        }).unwrap();
        if (isLoginError) {
            console.log(loginError);
        } else {
            dispatch(setUser({
                name: userName,
                token: response
            }))

            const user = isLoginIncludesInLocalStorage({userName, response})

            if (("pokemons" in user) === true) {
                if (user.pokemons[0] === null) {
                    localStorage.setItem(userName, JSON.stringify({
                        token: response,
                        pokemons: [
                            {
                                name: null,
                                id: getRandomNumber(),
                                img: null,
                                // perSecond: null
                            }
                        ]
                    }))
                }
                localStorage.setItem(userName, JSON.stringify({
                    token: response,
                    pokemons: user.pokemons
                }))
            } else {
                localStorage.setItem(userName, JSON.stringify({
                    token: response,
                    pokemons: [
                        {
                            name: null,
                            id: getRandomNumber(),
                            img: null,
                            // perSecond: null
                        }
                    ]
                }))
            }    
            navigate('/GamePage', {replace:false});
        }
    }
    const { 
        register, 
        handleSubmit, 
        formState: { errors },
    } = useForm<FormFields>({
        resolver: zodResolver(loginSchema)
    });
    
    const onSubmit: SubmitHandler<FormFields> = (data) => { 

        handleLogin(data.login, data.password); 
    }

    return (
        <div className='loginForm'>
            <form className="authForm" onSubmit={handleSubmit(onSubmit)}>
                <InputLoginComponent register={register} errors={errors}/>
                <InputPasswordComponent register={register} errors={errors}/>
                <button type="submit" className='submit'>Sign In</button>
            </form>
        </div>
    )

}