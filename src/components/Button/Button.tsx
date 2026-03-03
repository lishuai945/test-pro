import type { ReactNode } from 'react';
import './Button.css';

interface ButtonProps {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  iconOnly?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconOnly = false,
  fullWidth = false,
  onClick,
  className = '',
  ...props
}: ButtonProps) {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth && 'btn--full',
    iconOnly && 'btn--icon-only',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button className={classes} onClick={onClick} {...props}>
      {icon && <span className="material-symbols-rounded btn__icon">{icon}</span>}
      {!iconOnly && children && <span className="btn__label">{children}</span>}
    </button>
  );
}
