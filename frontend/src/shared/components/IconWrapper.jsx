import React from 'react';

// Consistent monochrome utility icon container
const IconWrapper = ({ children, className = '' }) => {
    return (
        <div
            className={`w-10 h-10 rounded-lg bg-surface-subtle border border-line flex items-center justify-center text-ink shrink-0 ${className}`}
        >
            {children}
        </div>
    );
};

export default IconWrapper;
