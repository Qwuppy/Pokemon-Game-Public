import type { ItemNames } from "@/entities/items/model/itemSlice"
import { Item } from "../item/Item"
import { closestCenter, closestCorners, DndContext, rectIntersection, useDroppable } from "@dnd-kit/core"
import { useState } from "react"
import './inventory.css'

// типы данных предмета
// !!требуется изменить локалсторедж, чтобы хранить положение (или нет, на уточнение)
export interface InventoryItem {
    id: number,
    name: ItemNames,
    width: number,
    height: number;
    position: {row: number, col: number}
}

interface CellProps {
    row: number;
    col: number;
    children?: React.ReactNode;
}

// Ячейка для drop-а
const Cell = ({ row, col, children}: CellProps) => {

    const { setNodeRef, isOver } = useDroppable({
        id: `cell-${row}-${col}`, //id клетки
    })

    return (
        <div
            ref={setNodeRef}
            className={`inventory-cell`}
        >
            {children}
        </div>
    );
};

const GamePageInventoryComponent = () => {

    // сетка
    const rows = 3;
    const cols = 5;
    // сейчас константы - далее брать из редакса

    // обьекты
    const [items, setItems] = useState<InventoryItem[]>([
        { id: 0, name: "BerryFirstLevel", width: 2, height: 2, position: { row: 0, col: 0 } },
        { id: 1, name: "PokeballFirstLevel", width: 1, height: 1, position: { row: 0, col: 2 } },
        { id: 2, name: "PokeballSecondLevel", width: 1, height: 1, position: { row: 0, col: 3 } },
    ])
    // сейчас константы - надо будет брать из редакс и преобразовывать


    // сенсоры для мыши - скорее всего не потребуется, либо кастомная настройка
    // const sensors = useSensors(
    //     useSensor(PointerSensor),
    //     useSensor(TouchSensor)
    // )

    const handleDragEnd = (event: any) => {
        const { active, over } = event; // active - предмет(id), over - ячейка(id) 
        if (!over) return;
    
        const [_, row, col] = over.id.split("-");
        const newRow = parseInt(row, 10);
        const newCol = parseInt(col, 10);
    
        setItems((prev) => {

            const movedItem = prev.find((item) => item.id === active.id);
            if (!movedItem) return prev;
    
            // проверка границ
            if (
                newRow + movedItem.height > rows ||
                newCol + movedItem.width > cols
            ) {
                return prev; 
            }
    
            // проверка занята ли ячейка
            const isOccupied = prev.some((item) => {
                if (item.id === movedItem.id) return false; 
                return (
                    newRow < item.position.row + item.height &&
                    newRow + movedItem.height > item.position.row &&
                    newCol < item.position.col + item.width &&
                    newCol + movedItem.width > item.position.col
                );
            });
    
            if (isOccupied) {
                return prev; 
            }
    
            // обновление позиции
            return prev.map((item) =>
                item.id === active.id
                    ? { ...item, position: { row: newRow, col: newCol } }
                    : item
            );
        });
        
    }

    return (
        <>
            <div className="container inventory">
                <p className="yellow-text-with-blue-border">Inventory</p>
                <div className="container inventory-area">
                    <DndContext onDragEnd={handleDragEnd} collisionDetection={rectIntersection} >
                        {/* collisionDetection не факт, что помогает отсутствие или смена значения, из-за проверки выхода за поля*/}
                        {/* sortablecontext убран, чтобы можно было выбирать любую ячейку и предмет не переносился сам */}
                        <div className="inventory-grid">
                            {/* генерация сетки */}
                            {Array.from({ length: rows }).map((_, row) =>
                                Array.from({ length: cols }).map((_, col) => {
                                    // поиск предмета в клетке
                                    const cellItem = items.find(
                                        (item) =>
                                            item.position.row === row &&
                                            item.position.col === col
                                    );

                                    return (
                                        // вынести Cell в отдельный компонент?
                                        <Cell key={`${row}-${col}`} row={row} col={col}>

                                            {cellItem && (
                                                <Item id={cellItem.id} name={cellItem.name} />
                                            )}

                                        </Cell>
                                    );
                                })
                            )}
                        </div>
                    </DndContext>
                </div>
            </div>
        </>
    )
}

export default GamePageInventoryComponent