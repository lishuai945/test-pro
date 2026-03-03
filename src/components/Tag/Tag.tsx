import type { ReactNode } from 'react';
import './Tag.css';

interface TagProps {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function Tag({
  children,
  active = false,
  onClick,
  className = '',
}: TagProps) {
  return (
    <button
      className={`tag ${active ? 'tag--active' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
