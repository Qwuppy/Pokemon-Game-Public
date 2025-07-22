// import type { InputLoginProps } from "./InputInterface";


export const InputLoginComponent = (props: {register, errors}) => {
    return (
        <>
            <div className='inputBlock'>
                <div className='spanLine'>
                    <p><span className='red'>*</span>Login</p>
                </div>
                <input {...props.register('login')} 
                    type="login" 
                    placeholder="Input login" 
                />
                {props.errors.login && (
                    <div className='errorText'>{props.errors.login.message}</div>
                )}
            </div>
        </>
    );
}
