import type { FC } from "react";
import './item.css'
import { useDraggable } from "@dnd-kit/core";

import type { ItemNames } from "@/entities/items/model/itemSlice"

// svg import 
import BerryFirstLevel from '@shared/assets/berryFirstLevelInventory.svg?react';
import PokeballFirstLevel from '@shared/assets/pokeballFirstLevelInventory.svg?react';
import PokeballSecondLevel from '@shared/assets/pokeballSecondLevelInventory.svg?react';


// данные для каждого айтема
const ItemData: Record<ItemNames, {

    img: FC<React.SVGProps<SVGSVGElement>>;
    width: number;
    height: number;

}> = {

    BerryFirstLevel: { img: BerryFirstLevel, width: 2, height: 2},
    PokeballFirstLevel: { img: PokeballFirstLevel, width: 1, height: 1},
    PokeballSecondLevel: { img: PokeballSecondLevel, width: 1, height: 1}

}

interface ItemProps {
    id: number;
    name: ItemNames;
}

export const Item = (props: ItemProps) => {

    const itemData = ItemData[props.name]
    const ItemImage = itemData.img

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
    } = useDraggable({
        id: props.id
    })

    // визуализация перемещения
    const style = {
        transform: transform
        ? `translate3d(${transform.x}px, ${transform.y}px, 0)` 
        : undefined,
    };

    return (
        <>
            <div 
                ref={setNodeRef}
                style={style}
                {...attributes} 
                {...listeners} 
                className={`inventory-item ${props.name}`}
            >
                <ItemImage style={{touchAction: 'none'}}/>
            </div>
        </>
    )
}