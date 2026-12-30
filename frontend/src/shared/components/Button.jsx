import React from 'react';
import { Link } from 'react-router-dom';

const base =
    'inline-flex items-center justify-center gap-2 no-underline cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-xs sm:text-sm',
    lg: 'px-6 py-3 text-sm'
};

const variants = {
    primary: 'btn-duo-primary',
    accent: 'btn-duo-accent',
    secondary: 'btn-duo-secondary',
    success: 'btn-duo-success',
    ghost: 'bg-transparent text-ink font-extrabold uppercase tracking-wide rounded-2xl hover:bg-surface-subtle transition-colors',
    link: 'text-accent hover:text-accent-dark hover:underline px-0 py-0 font-extrabold'
};

/**
 * Shared Duolingo-style 3D chunky tactile button / link primitive.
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
            ? `inline-flex items-center gap-1.5 text-sm no-underline transition-colors ${variants.link} ${className}`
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
