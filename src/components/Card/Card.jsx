import './card.css';

const Card = ({ children, className = '', ...rest }) => {
    return (
        <div className={['card', className].filter(Boolean).join(' ')} {...rest}>
            {children}
        </div>
    )
}

const CardHeader = ({ children, className = '', ...rest }) => {
    return (
        <div className={['card-header', className].filter(Boolean).join(' ')} {...rest}>
            {children}
        </div>
    )
}

const CardContent = ({ children, className = '', ...rest }) => {
    return (
        <div className={['card-body', className].filter(Boolean).join(' ')} {...rest}>
            {children}
        </div>
    )
}

const CardFooter = ({ children, className = '', ...rest }) => {
    return (
        <div className={['card-footer', className].filter(Boolean).join(' ')} {...rest}>
            {children}
        </div>
    )
}

// Attach subcomponents to main Card component
Card.Header = CardHeader;
Card.Body = CardContent;
Card.Footer = CardFooter;

export default Card;