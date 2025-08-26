import { useEffect, type ReactNode } from "react";
import { selectAuth } from "../../redux/authSlice";
import { useAppSelector } from "../../redux/hooks";
import { useNavigate } from "react-router-dom";
import { useRefreshTokenMutation } from "../../redux/authApi";


type AuthorizedGuardProps = {
    children: ReactNode
}



const AuthorizedGuard = ({ children }: AuthorizedGuardProps) => {

        const {name} = useAppSelector(selectAuth);
        const navigate = useNavigate();

        const userData = JSON.parse(localStorage.getItem(name || '') || '');

        const userToken = userData.token;
    
        console.log(userToken);

        const [refreshToken] = useRefreshTokenMutation();




        useEffect(() => {
            const handleRefresh = async () => {
                console.log(userToken);
                const response = await refreshToken({ refreshToken: userToken}).unwrap();
                console.log(response);
                // return response
            }
            
            if (userToken) {
                handleRefresh();
                navigate('/*');
            }
        }, [userToken, navigate])


        

        return <>{children}</>

}

export default AuthorizedGuard;