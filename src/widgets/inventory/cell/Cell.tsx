import { useDroppable } from "@dnd-kit/core";


interface CellProps {
    row: number;
    col: number;
    children?: React.ReactNode;
}

export const Cell = ({row, col, children}: CellProps) => {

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
}