import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import { useEffect, type ReactNode } from "react";
import { selectAuth } from "../../model/authSlice";
import { useRefreshTokenMutation } from "../../api/authApi";
import { setDataToLocalStorage } from "@/entities/localstorage/setLocalStorage";



type AuthorizedGuardProps = {
    readonly children: ReactNode
}


const AuthorizedGuard = ({ children }: AuthorizedGuardProps) => {

        const {name} = useAppSelector(selectAuth);
        const stringName = name as string;

        const navigate = useNavigate();

        const [refreshToken] = useRefreshTokenMutation();

        useEffect(() => {
            const handleRefresh = async () => {               
                try {

                    const response = await refreshToken().unwrap();
                    setDataToLocalStorage({
                        userName: stringName,
                        token: response.access_token,
                        pokemons: null,
                        balance: null,
                        inventory: null
                    })

                } catch (error) {

                    console.log('refresh failed, ', error);
                    navigate('/*');
                    
                }

            }
            handleRefresh();
        }, [navigate])


        

        return <>{children}</>

}

export default AuthorizedGuard;