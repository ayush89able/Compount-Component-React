import React , { createContext, useContext } from 'react';
import './advancedCard.css';
//Context to share data between card and its subcomponents
const CardContext = createContext();

const AdvancedCard = ({ children, className, isExpandable = false, ...rest }) => {
    const[expanded, setExpanded] = React.useState(false);
    const toggle = () => setExpanded((prev) => !prev);

    const contextValue = {
        expanded,
        toggle,
        isExpandable
    }

    return (
        <CardContext.Provider value={contextValue}>
            <div className={['my-advanced-card', className].filter(Boolean).join(' ')} {...rest}>
                {children}
            </div>
        </CardContext.Provider>
    )
}

function CardHeader({ children, className = '', ...rest }) {
    return (
        <div className={['my-advanced-card-header', className].filter(Boolean).join(' ')} {...rest}>
            {children}
        </div>
    )
}

function CardBody({ children, className = '', ...rest }) {
    const { expanded, isExpandable } = useContext(CardContext);
    if(isExpandable && !expanded) return null;

    return (
        <div className={['my-advanced-card-body', className].filter(Boolean).join(' ')} {...rest}>
            {children}
        </div>
    )
}

function CardFooter({ children, className, ...rest }) {
    const { toggle, isExpandable, expanded } = useContext(CardContext);
    return (
        <div className={['my-advanced-card-footer', className].filter(Boolean).join(' ')} {...rest}>
            {children}
            {isExpandable && (
                <button class='toggle-btn' onClick={toggle}>
                    {expanded ? 'Collapse' : 'Expand'}
                </button>
            )}
        </div>
    )
}

// Attach subcomponents to main AdvancedCard component
AdvancedCard.Header = CardHeader;
AdvancedCard.Body = CardBody;
AdvancedCard.Footer = CardFooter;

export default AdvancedCard;