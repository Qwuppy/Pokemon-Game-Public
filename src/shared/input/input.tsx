import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { FormFields } from "../../entities/authForm/register/RegistrationForm";


interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    register: UseFormRegister<FormFields>;
    errors?: FieldErrors<FormFields>;
    fieldName: "login" | "password" | "confirmPassword";
}

const InputComponent: React.FC<InputProps> = ({register, errors, fieldName, ...props}) => {

    // если отделять оболочку от инпута, тогда надо подключать контекст или прокидывать пропсы дальше в компонент инпута

    return (
        <div className='inputBlock'>
            <div className='spanLine'>
                <p><span className='red'>*</span>Login</p>
            </div>
            <input 
                id={fieldName}
                {...register(fieldName)} 
                {...props}
            />
            {errors?.[fieldName] && (
                <div className='errorText'>{errors[fieldName]?.message}</div>
            )}
        </div>
    )
}

const Login: React.FC<Omit<InputProps, "fieldName">> = (props) => {
    return (
        <InputComponent 
            {...props} 
            fieldName="login" 
            placeholder="Input login" 
            type="login" 
        />
    )
}

const Password: React.FC<Omit<InputProps, "fieldName">> = (props) => {
    return (
        <InputComponent 
            {...props} 
            fieldName="password" 
            placeholder="Input password" 
            type="password" 
        />
    )
}

const ConfirmPassword: React.FC<Omit<InputProps, "fieldName">> = (props) => {
    return (
        <InputComponent 
            {...props} 
            fieldName="confirmPassword" 
            placeholder="Input password again" 
            type="confirmPassword" 
        />
    )
}


export const Input = {
    Login,
    Password,
    ConfirmPassword
};