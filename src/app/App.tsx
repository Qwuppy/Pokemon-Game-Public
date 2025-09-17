import { RouterProvider } from "react-router-dom"
import router from "./routers/AppRouter"
import { useEffect } from "react"
import { setDataToLocalStorage } from "@/entities/localstorage/setLocalStorage"
import { useSelector } from "react-redux"
import type { RootState } from "./store-types"


function App() {

    const { pokemons } = useSelector((state: RootState) => state.pokemons);
    const balance = useSelector((state: RootState) => state.counter.balance);
    const token = useSelector((state: RootState) => state.auth.token);
    const name = useSelector((state: RootState) => state.auth.name);
    const inventory = useSelector((state: RootState) => state.items.items)

    useEffect(() => {
        const handleBeforeUnload = () => {

            const userName = name as string

            setDataToLocalStorage({
                userName: userName,
                token: token,
                pokemons: pokemons.map(item => ({
                    name: item.name!,
                    nickName: item.nickName!,
                    imgUrl: item.imgUrl!,
                    weight: item.weight!,
                    pokemonLocalId: item.id!
                })),
                balance: balance,
                inventory: inventory.map(item => ({
                    name: item.name!
                }))
            })
        }

        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        }
    })

    return (
        <RouterProvider router={router} />
    )
}

export default App
