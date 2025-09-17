import { useAppDispatch } from "@/app/hooks"
import { useEffect, useState } from "react";
import { setItem, type ItemNames } from "../model/itemSlice";
import { getDataFromLocalStorage } from "@/entities/localstorage/getLocalstorage";
import { setDataToLocalStorage } from "@/entities/localstorage/setLocalStorage";

const setItemToLocalStorage = (userName: string, itemName: ItemNames) => {

    const userLocalData = getDataFromLocalStorage(userName);
    console.log(userLocalData);
    if (userLocalData.inventory == null) {

        setDataToLocalStorage({
            userName: userName,
            token: null,
            pokemons: null,
            balance: null,
            inventory: [
                {
                    name: itemName
                }
            ]
        })
        
    } else {

        const itemDataToSet = [...userLocalData.inventory, ...[{
            name: itemName
        }]]

        setDataToLocalStorage({
            userName: userName,
            token: null,
            pokemons: null,
            balance: null,
            inventory: itemDataToSet
        })
    }
}

export const useCreateItemFunc = (userName: string) => {

    const dispatch = useAppDispatch();
    const [value, setValue] = useState<ItemNames | null>(null);

    const createItem = (props: ItemNames) => {
        setValue(props)
    }

    useEffect(() => {
        if (value) {
            dispatch(setItem({name: value}));
            setItemToLocalStorage(userName, value);
        }
    }, [value]);

    return createItem
}