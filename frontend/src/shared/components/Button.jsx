import React from 'react';
import { Link } from 'react-router-dom';

const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-150 no-underline cursor-pointer active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed';

const sizes = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-sm'
};

const variants = {
    primary: 'bg-chassis text-white hover:bg-accent btn-tactile',
    accent: 'bg-accent text-white hover:bg-accent-dark btn-tactile',
    secondary: 'bg-surface text-ink border border-line-strong hover:border-ink hover:bg-surface-subtle',
    ghost: 'bg-transparent text-ink hover:bg-surface-subtle',
    link: 'text-accent hover:text-accent-dark hover:underline px-0 py-0'
};

/**
 * Shared tactile button / link primitive.
 * Renders a router Link when `to` is given, otherwise a <button>.
 */
const Button = ({
    to,
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...rest
}) => {
    const cls =
        variant === 'link'
            ? `inline-flex items-center gap-1.5 text-sm font-semibold no-underline transition-colors ${variants.link} ${className}`
            : `${base} ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`;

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
