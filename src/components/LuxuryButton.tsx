import React from 'react';
import { motion } from 'motion/react';
import { SquircleIcon } from './SquircleIcon';

type ButtonVariant = 'primary' | 'secondary' | 'emerald' | 'ghost' | 'glass';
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
  primary:
    'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.45)] hover:shadow-[0_16px_32px_-6px_rgba(37,99,235,0.6)] border border-blue-500/40',
  secondary:
    'bg-white text-slate-900 border border-slate-200 shadow-sm hover:border-blue-300 hover:bg-slate-50',
  emerald:
    'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-[0_12px_24px_-6px_rgba(16,185,129,0.4)] hover:shadow-[0_16px_28px_-6px_rgba(16,185,129,0.55)] border border-emerald-500/40',
  ghost:
    'bg-transparent text-slate-700 hover:text-blue-700 hover:bg-blue-50/80 border border-transparent',
  glass:
    'bg-white/15 backdrop-blur-md text-white border border-white/30 hover:bg-white/25 shadow-lg',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs rounded-xl gap-2',
  md: 'px-5 py-2.5 text-sm rounded-2xl gap-2.5',
  lg: 'px-7 py-3.5 text-sm sm:text-base rounded-2xl gap-3',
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
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -1.5, scale: 1.01 }}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex items-center justify-center font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {squircleIcon && (
        <SquircleIcon
          size="xs"
          variant={variant === 'secondary' || variant === 'ghost' ? 'blue' : 'white'}
        >
          {squircleIcon}
        </SquircleIcon>
      )}
      <span>{children}</span>
    </motion.button>
  );
};
