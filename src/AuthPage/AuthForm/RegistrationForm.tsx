import {useForm, type SubmitHandler} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { InputLoginComponent } from './InputsFolder/InputLogin'
import { InputPasswordComponent } from './InputsFolder/InputPassword';
import { InputConfirmPasswordComponent } from './InputsFolder/InputConfirmPassword';
import { data, replace, useNavigate } from 'react-router-dom';
import { useRegisterUserMutation } from '../../redux/authApi';
import { useEffect } from 'react';
import { useAppDispatch } from '../../redux/hooks';
import { setUser } from '../../redux/authSlice';

const registrationSchema = z.object({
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
    ),

    confirmPassword: z.string()
    .min(8, {message: "Password must be at least 8 characters long"})
    .max(24, {message: "Password must be maximum 24 characters long"})
    .refine(
        (value) => /^[a-zA-Z0-9!@#$%^&?*]+$/.test(value), {
            message: "The password can only contain Latin characters, numbers and special characters (!, $ and etc)"
        }
    )
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"]
})

export type FormFields = z.infer<typeof registrationSchema>

export const RegistrationForm = () => {

    const [
        registerUser, 
        {
            data: registerData, 
            isSuccess: isRegisterSucces, 
            isError: isRegisterError, 
            error: registerError,
        }
    ] = useRegisterUserMutation();

    const navigate = useNavigate();

    const dispatch = useAppDispatch();

    const handleRegister = async (userName: any, password: any) => {

        const response = await registerUser({
            companyName: `${userName}Company`,
            userName, 
            email: `${userName}@gmail.com`,
            password
        }).unwrap();
        
        if (isRegisterError) {
            alert(registerError)
        } else {
            dispatch(setUser({
                name: userName,
                token: response
            }))
            localStorage.setItem(userName, JSON.stringify({
                token: response,
                pokemons: [123]
            }))
            navigate('/GamePage', {replace:false});
        }
    }

    const { 
        register, 
        handleSubmit, 
        formState: { errors },
    } = useForm<FormFields>({
        resolver: zodResolver(registrationSchema)
    });

    const onSubmit: SubmitHandler<FormFields> = (data) => { 
        handleRegister(data.login, data.password); 
    }
        // console.log(data.login, data.password);
        // navigate('/GamePage', {replace:false});

    return (
        <div className='registrationForm'>
            <form className="authForm" onSubmit={handleSubmit(onSubmit)}>
                <InputLoginComponent register={register} errors={errors}/>
                <InputPasswordComponent register={register} errors={errors}/>
                <InputConfirmPasswordComponent register={register} errors={errors}/>
                <button type="submit" className='submit'>Sign in</button>
            </form>
        </div>
    )

}