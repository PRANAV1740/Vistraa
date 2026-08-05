'use client';
import React from 'react';

type ButtonVariant = 'primary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    loading?: boolean;
    children: React.ReactNode;
}

const base =
    'inline-flex items-center justify-center font-body font-medium tracking-wide rounded-[var(--radius-btn)] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-rose)] focus-visible:ring-offset-2';

const variants: Record<ButtonVariant, string> = {
    primary:
        'bg-[var(--color-plum)] text-white hover:bg-[var(--color-rose)] active:scale-[0.98]',
    outline:
        'border border-[var(--color-plum)] text-[var(--color-plum)] hover:bg-[var(--color-blush)] active:scale-[0.98]',
    ghost:
        'text-[var(--color-plum)] hover:bg-[var(--color-blush)] active:scale-[0.98]',
};

const sizes: Record<ButtonSize, string> = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-sm',
};

export default function Button({
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    children,
    className = '',
    disabled,
    ...props
}: ButtonProps) {
    return (
        <button
            className={[
                base,
                variants[variant],
                sizes[size],
                fullWidth ? 'w-full' : '',
                className,
            ].join(' ')}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    {children}
                </span>
            ) : (
                children
            )}
        </button>
    );
}
