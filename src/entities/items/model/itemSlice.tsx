import { createSlice, current, type PayloadAction } from "@reduxjs/toolkit"

export type ItemNames = 'BerryFirstLevel' | 'PokeballFirstLevel' | 'PokeballSecondLevel'

export interface ItemData {
    id: number | null,
    name: ItemNames | null,
    imgUrl: string | null,
    weight: number | null,
    height: number | null,
}

export interface ItemDataState {
    items: ItemData[]
}

export interface ItemPayload {
    name: ItemNames
}

export type ItemPayloadWithArrayOption = ItemPayload | ItemPayload[]

export const ItemProps: Record<ItemNames, {
    imgUrl: string,
    weight: number,
    height: number
}> = {
    'BerryFirstLevel': {
        imgUrl: 'src/shared/assets/berryFirstLevel.svg',
        weight: 2,
        height: 2
    },
    'PokeballFirstLevel': {
        imgUrl: 'src/shared/assets/pokeballFirstLevel.svg',
        weight: 1,
        height: 1,
    },
    'PokeballSecondLevel': {
        imgUrl: 'src/shared/assets/pokeballSecondLevel.svg',
        weight: 1,
        height: 1
    }
}

const initialState: ItemDataState = {
    items: []
}

export const itemSlice = createSlice({
    name: 'items',
    initialState,
    reducers: {
        setItem: (state, action: PayloadAction<ItemPayload>) => {
            const { name } = action.payload;
            const props = ItemProps[name];

            const newItem: ItemData = {
                id: state.items.length === 0 
                    ? 0 
                    : Math.max(...state.items.map(p => p.id ?? 0)) + 1,
                name: name,
                imgUrl: props.imgUrl,
                weight: props.weight,
                height: props.height
            }
            state.items = [...state.items, newItem];
            console.log(state.items);
        },
        renderItems: (state, action: PayloadAction<ItemPayloadWithArrayOption>) => {
            const payload = Array.isArray(action.payload)
                ? action.payload
                : [action.payload]

            const toAdd: ItemData[] = [];

            payload.forEach(itemPayload => {
                const { name } = itemPayload;
                const props = ItemProps[name];

                const newItem: ItemData = {
                    id: state.items.length === 0
                        ? 0
                        : Math.max(...state.items.map(p => p.id ?? 0)) + 1,
                    name: name,
                    imgUrl: props.imgUrl,
                    weight: props.weight,
                    height: props.height
                }

                toAdd.push(newItem);
            })
            state.items = [...state.items, ...toAdd];
            console.log(state.items);
        }
    }
});

export const { setItem, renderItems } = itemSlice.actions;
export default itemSlice.reducer;
