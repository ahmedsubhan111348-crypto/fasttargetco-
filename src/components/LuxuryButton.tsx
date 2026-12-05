import React from 'react';
import { SquircleIcon } from './SquircleIcon';

type ButtonVariant = 'primary' | 'hot' | 'secondary' | 'emerald' | 'ghost' | 'glass';
type ButtonSize = 'sm' | 'md' | 'lg';

interface LuxuryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: ButtonVariant;
  size?: ButtonSize;
  squircleIcon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'zg-btn-primary',
  hot: 'zg-btn-hot',
  secondary: 'zg-btn-glass',
  emerald:
    'rounded-full font-bold text-[var(--em2)] border border-[var(--em-line)] bg-[var(--em-dim)] hover:bg-[var(--em-dim-hover)] hover:-translate-y-[3px] transition-all duration-300 shadow-[var(--shadow-sm)]',
  ghost:
    'rounded-full font-bold text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] border border-transparent transition-all duration-200',
  glass: 'zg-btn-glass',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[13px] gap-2',
  md: 'px-6 py-2.5 text-[14px] gap-2.5',
  lg: 'px-7 py-3.5 text-[14px] sm:text-[15px] gap-2.5',
};

export const LuxuryButton: React.FC<LuxuryButtonProps> = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  squircleIcon,
  disabled = false,
  className = '',
  fullWidth = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center tracking-tight whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {squircleIcon && (
        <SquircleIcon
          size="xs"
          variant={variant === 'secondary' || variant === 'ghost' || variant === 'glass' ? 'blue' : 'white'}
        >
          {squircleIcon}
        </SquircleIcon>
      )}
      <span>{children}</span>
    </button>
  );
};
