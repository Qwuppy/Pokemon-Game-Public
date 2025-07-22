// import type { InputLoginProps } from "./InputInterface";


export const InputPasswordComponent = (props: {register, errors}) => {
    return (
        <>
            <div className='inputBlock'>
                <div className='spanLine'>
                    <p><span className='red'>*</span>Password</p>
                </div>
                <input {...props.register('confirmPassword')} 
                    type="password" 
                    placeholder="Input password" 
                />
                {props.errors.password && (
                    <div className='errorText'>{props.errors.password.message}</div>
                )}
            </div>

        </>
    );
}