import { useState } from 'react';
import {useForm, type SubmitHandler} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import "@fontsource/roboto"; 
import './../authForm.css'
import { useAppDispatch } from '@app/hooks';
import { useLoginUserMutation } from '@entities/user/api/authApi';
import { setUser } from '@entities/user/model/authSlice';
import { Input } from '@shared/ui/input/Input';
import { useCreatePokemonFunc } from '@/entities/pokemon/lib/createPokemon';
import { useNavigate } from 'react-router-dom';
import { setDataToLocalStorage } from '@/entities/localstorage/setLocalStorage';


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
    
    const [userName, setUserName] = useState<string>('');

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const {create} = useCreatePokemonFunc(userName);

    const handleLogin = async (userName: string, password: string) => {
        // localStorage.clear();
        const response = await loginUser({ 
            companyName: `${userName}Company`,
            userName, 
            email: `${userName}@gmail.com`,
            password
        }).unwrap();

        if (isLoginError) {

            console.log(loginError);

        } else {

            setUserName(userName);
            try {

                const user = JSON.parse(localStorage.getItem(userName) || '');

                // если код начал выполняться, значит пользователь есть, требуется проверка наличие раздела pokemons

                if (("pokemons" in user) === true) {

                    //если раздел pokemons есть, то проверить на то пустой ли первый pokemons
                    //если да, то засетить пустой массив и создать покемона

                    if (user.pokemons[0]?.name === null) {
                        setDataToLocalStorage({
                            userName: userName,
                            token: response.access_token,
                            pokemons: null,
                            balance: null,
                            inventory: null
                        })
                        await create();
                        dispatch(setUser({
                            name: userName
                        }))
                        navigate('/GamePage', {replace: false});
                    } else {

                        dispatch(setUser({
                            name: userName
                        }))
                        navigate('/GamePage', {replace: false});

                    }


                } else {
                    setDataToLocalStorage({
                        userName: userName,
                        token: response.access_token,
                        pokemons: null,
                        balance: null,
                        inventory: null
                    })
                    await create();
                    dispatch(setUser({
                        name: userName
                    }))
                    navigate('/GamePage', {replace: false});
                    // если раздела pokemons нет, то засетить пустой массив и создать покемона
                }
                
            } catch (error) {
                console.log(error);

                // ошибка = пользователя нет, требуется создание
                localStorage.setItem(userName, JSON.stringify({
                    token: response,
                    pokemons: null,
                    balance: 0,
                    inventory: null
                }))

                await create();
                dispatch(setUser({
                    name: userName
                }))
                navigate('/GamePage', {replace: false});

            }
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
                <Input.Login register={register} errors={errors} />
                <Input.Password register={register} errors={errors} />
                <button type="submit" className='submit'>Sign In</button>
            </form>
        </div>
    )
}