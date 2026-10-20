import React from 'react';
import { Link } from 'react-router-dom';

const base =
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold transition-colors no-underline cursor-pointer';

const variants = {
    primary: 'bg-accent text-white hover:bg-accent-dark',
    ghost: 'bg-transparent text-ink border border-line hover:border-ink',
    link: 'text-accent hover:underline px-0 py-0'
};

/**
 * Shared button / link primitive so the whole app stays visually consistent.
 * Renders a router Link when `to` is given, otherwise a <button>.
 */
const Button = ({ to, variant = 'primary', className = '', children, ...rest }) => {
    const cls = `${variant === 'link' ? 'inline-flex items-center gap-1.5 text-sm font-semibold no-underline' : base} ${variants[variant]} ${className}`;
    if (to) {
        return (
            <Link to={to} className={cls} {...rest}>
                {children}
            </Link>
        );
    }
    return (
        <button type="button" className={cls} {...rest}>
            {children}
        </button>
    );
};

export default Button;
