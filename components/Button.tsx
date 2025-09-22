import React from 'react';

interface ButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'tertiary';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ onClick, disabled = false, children, variant = 'primary', className = '' }) => {
  const baseClasses = "w-full flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none";

  const variantClasses = {
    primary: 'text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-xl',
    secondary: 'text-purple-600 bg-white border-2 border-purple-200 hover:bg-purple-50 hover:border-purple-400',
    tertiary: 'text-purple-600 bg-purple-100 hover:bg-purple-200 shadow-sm'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
