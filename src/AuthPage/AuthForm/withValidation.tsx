import { useEffect, type ReactNode } from "react";
import { selectAuth } from "../../redux/authSlice";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { useNavigate } from "react-router-dom";
import { useRefreshTokenMutation } from "../../redux/authApi";
import { setWeight } from "../../redux/weightSlice";


type AuthorizedGuardProps = {
    children: ReactNode
}


const AuthorizedGuard = ({ children }: AuthorizedGuardProps) => {

        const {name} = useAppSelector(selectAuth);
        const navigate = useNavigate();
        const dispatch = useAppDispatch();

        const userData = JSON.parse(localStorage.getItem(name || '') || '');
        const userPokemons = userData.pokemons

        const [refreshToken] = useRefreshTokenMutation();

        useEffect(() => {
            const handleRefresh = async () => {               
                try {

                    const response = await refreshToken().unwrap();
                    localStorage.setItem(name, JSON.stringify({
                        token: response.access_token,
                        pokemons: userPokemons
                    }))

                } catch (error) {

                    console.log('refresh failed, ', error);
                    navigate('/*');
                    
                }

            }
            handleRefresh();
            dispatch(setWeight(`${name}`));
        }, [navigate])


        

        return <>{children}</>

}

export default AuthorizedGuard;