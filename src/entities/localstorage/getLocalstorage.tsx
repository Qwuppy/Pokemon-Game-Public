

export const getDataFromLocalStorage = (userName: string) => {

    
    const userData = JSON.parse(localStorage.getItem(userName) || '');

    return {
        pokemons: userData.pokemons,
        balance: userData.balance,
        token: userData.token,
        inventory: userData.inventory
    }
}