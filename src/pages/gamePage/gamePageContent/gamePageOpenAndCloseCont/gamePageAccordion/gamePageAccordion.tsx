import { useEffect, useRef, useState } from "react";
import ChevronDown from '../../../../../shared/assets/ChevronDown.svg?react'
import ChevronUp from '../../../../../shared/assets/ChevronUp.svg?react'
import './gamePageAccordion.css'

export const Accordion = (props: {title: string, children: React.ReactNode}) => {

    const [active, setActive] = useState(false);
    const content = useRef<HTMLDivElement | null>(null)
    const [height, setHeight] = useState('0px');

    function toggleAccordion() {
        setActive(!active);
    }

    useEffect(() => {
        if (active && content.current) {
            setHeight(`${content.current.scrollHeight}px`);
        } else {
            setHeight("0px");
        }
    }, [active]);

    return (
        <div className="accordionSection">
            <div 
                className={`accordionHeader accordion${active ? 'Active' : 'NotActive'}`}
                onClick={toggleAccordion}
            >
                <p className="accordionTitle yellow-text-with-blue-border">{props.title}</p>
                {active ? <ChevronUp className="img"/> : <ChevronDown className="img"/>}
            </div>
            <div
                ref={content}
                style={{maxHeight: `${height}`}}
                className="accordionContentContainer"
            >
                <div className="accordionContent">
                    {props.children}
                </div>
            </div>
        </div>
    )
}