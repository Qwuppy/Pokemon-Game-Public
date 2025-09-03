// import type { InputProps } from "./InputInterface";


export const InputConfirmPasswordComponent = (props: {register, errors}) => {
    return (
        <>
            <div className='inputBlock'>
                <div className='spanLine'>
                    <p><span className='red'>*</span>Password confirmation</p>
                </div>
                <input {...props.register('confirmPassword')} 
                    type="confirmPassword" 
                    placeholder="Input password again" 
                />
                {props.errors.confirmPassword && (
                    <div className='errorText'>{props.errors.confirmPassword.message}</div>
                )}
            </div>

        </>
    );
}