import {useForm, type SubmitHandler} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import "@fontsource/roboto"; 
import './AuthForm.css'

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

    const { 
        register, 
        handleSubmit, 
        formState: { errors },
    } = useForm<FormFields>({
        resolver: zodResolver(loginSchema)
    });

    const onSubmit: SubmitHandler<FormFields> = (data) => {
        console.log(data.login, data.password);
    }

    return (
        <div className='loginForm'>
            <form className="authForm" onSubmit={handleSubmit(onSubmit)}>
                <div className='inputBlock'>
                    <div className='spanLine'>
                        <p><span className='red'>*</span>Login</p>
                    </div>
                    <input {...register('login')} 
                        type="login" 
                        placeholder="Input login" 
                    />
                    {errors.login && (
                        <div className='errorText'>{errors.login.message}</div>
                    )}
                </div>
                <div className='inputBlock'>
                    <div className='spanLine'>
                        <p><span className='red'>*</span>Password</p>
                    </div>
                        <input {...register('password')} 
                        type="password" 
                        placeholder="Input password" 
                    />
                    {errors.password && (
                        <div className='errorText'>{errors.password.message}</div>
                    )}
                </div>

                <button type="submit" className='submit'>Sign In</button>
            </form>
        </div>
    )

}