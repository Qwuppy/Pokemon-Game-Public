import { useEffect, useRef, useState } from "react";
import { useAccordion } from "./accordionContext";
import ChevronUp from '../../../../../shared/assets/chevronUp.svg?react'
import ChevronDown from '../../../../../shared/assets/chevronDown.svg?react'
import './accordion.css'

type AccordionProps = {
    id?: string;
    title: string;
    children: React.ReactNode;
}

export const Accordion: React.FC<AccordionProps> = ({ id, title, children}) => {
    
    // если id Не передан
    const resolveId = id ?? title 

    // для сценария когда Accordion внутри AccordionManager
    const accordion = useAccordion();
    const isInManager = Boolean(accordion);

    // для сценария когда Accordion без AccordionManager
    const [localOpen, setLocalOpen] = useState(false);

    const isOpen = isInManager ? accordion!.openItem === resolveId : localOpen;

    const contentRef = useRef<HTMLDivElement | null>(null);
    const [height, setHeight] = useState("0px");

    useEffect(() => {
        if (isOpen && contentRef.current) {
            setHeight(`${contentRef.current.scrollHeight}px`);
        } else {
            setHeight("0px")
        }
    }, [isOpen]);

    const toggleAccordion = () => {
        if (isInManager) {
            accordion!.toggleItem(resolveId);
        } else {
            setLocalOpen((prev) => !prev)
        }
    }
    
    return (
        <div className="accordionSection">
            <div 
                className={`accordionHeader accordion${isOpen ? 'Active' : 'NotActive'}`}
                onClick={toggleAccordion}
                style={{cursor: "pointer"}}
            >
                <p className="accordionTitle yellow-text-with-blue-border">{title}</p>
                {isOpen ? <ChevronUp className="img"/> : <ChevronDown className="img"/>}
            </div>
            <div
                ref={contentRef}
                style={{maxHeight: `${height}`}}
                className="accordionContentContainer"
            >
                <div className="accordionContent">
                    {children}
                </div>
            </div>
        </div>
    )
}