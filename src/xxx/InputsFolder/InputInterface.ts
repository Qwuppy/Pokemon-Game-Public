import type { UseFormRegister } from "react-hook-form";



export interface InputLoginProps {
    register: UseFormRegister<{
        login: string;
        password: string;
    }>
}