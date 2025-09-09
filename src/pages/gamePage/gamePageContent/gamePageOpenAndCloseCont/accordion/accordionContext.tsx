import { createContext, useContext } from "react";


export type accordionContextType = {
    openItem: string | null;
    toggleItem: (id: string) => void;
};

export const AccordionContext = createContext<accordionContextType | undefined>(undefined);

export const useAccordion = () => useContext(AccordionContext)