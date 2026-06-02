import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-slate-700 text-sm font-semibold mb-2 ml-1">
                    {label}
                </label>
            )}
            <input
                className={`
                    w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50
                    text-slate-800 placeholder-slate-400
                    focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                    transition-all duration-200
                    ${error ? 'border-red-500 focus:ring-red-200 focus:border-red-500' : ''}
                    ${className}
                `}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-500 ml-1">{error}</p>
            )}
        </div>
    );
};

export default Input;
