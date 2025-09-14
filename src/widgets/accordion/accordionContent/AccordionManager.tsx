import { useState } from "react"
import { AccordionContext } from "./AccordionContext";


export const AccordionManager: React.FC<{ children: React.ReactNode }> = ({children}) => {

    const [openItem, setOpenItem] = useState<string | null>(null);

    const toggleItem = (id: string) => {
        setOpenItem((prev) => (prev === id ? null : id));
    };
    
    return (
        <AccordionContext.Provider value={{ openItem, toggleItem }}>
            {children}
        </ AccordionContext.Provider>
    )
}