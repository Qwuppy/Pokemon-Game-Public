import type { authApi } from "@entities/user/api/authApi";
import type { pokemonApi } from "@entities/pokemon/api/pokemonApi";
import authReducer from "@entities/user/model/authSlice";
import counterReducer from "@entities/balance/counterSlice";
import pokemonReducer from "@entities/pokemon/model/pokemonSlice";
import itemReducer from '@entities/items/model/itemSlice'

export interface RootState {
    auth: ReturnType<typeof authReducer>;
    counter: ReturnType<typeof counterReducer>;
    pokemons: ReturnType<typeof pokemonReducer>;
    items: ReturnType<typeof itemReducer>;
    [authApi.reducerPath]: ReturnType<typeof authApi.reducer>;
    [pokemonApi.reducerPath]: ReturnType<typeof pokemonApi.reducer>;
}
