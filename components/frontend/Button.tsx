// components/Button.tsx
'use client'; 

import React from 'react';
import clsx from 'clsx'; 

type ButtonVariant = 'primary' | 'secondary';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export default function Button({ 
  children, 
  variant = 'primary', 
  className, 
  ...props 
}: ButtonProps) {
  
  const baseStyles = 'px-6 py-3 font-semibold rounded-lg shadow-md transition duration-300 focus:outline-none focus:ring-4';
  
  const variantStyles = {
    'bg-brand-primary text-white hover:bg-indigo-700 focus:ring-indigo-500/50': variant === 'primary',
    'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400/50': variant === 'secondary',
  };

  return (
    <button className={clsx(baseStyles, variantStyles, className)} {...props}>
      {children}
    </button>
  );
}