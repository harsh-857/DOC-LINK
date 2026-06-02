import React from 'react';
import { motion } from 'framer-motion';

const variants = {
    primary: 'bg-slate-900 text-white border-2 border-slate-900 hover:bg-white hover:text-slate-900 shadow-lg shadow-slate-900/20',
    secondary: 'bg-slate-700 text-white border-2 border-slate-700 hover:bg-white hover:text-slate-700 shadow-lg shadow-slate-700/20',
    outline: 'border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white',
    ghost: 'text-slate-700 hover:bg-slate-100',
    danger: 'bg-red-600 text-white border-2 border-red-600 hover:bg-white hover:text-red-600',
};

const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg',
};

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    isLoading = false,
    ...props
}) => {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
                rounded-full font-semibold transition-all duration-200 
                flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed
                ${variants[variant]} 
                ${sizes[size]} 
                ${className}
            `}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading && (
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
            )}
            {children}
        </motion.button>
    );
};

export default Button;
