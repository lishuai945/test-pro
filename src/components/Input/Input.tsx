import type { ChangeEvent, ReactNode } from 'react';
import './Input.css';

interface InputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  icon?: string;
  suffix?: ReactNode;
  className?: string;
}

export default function Input({
  type = 'text',
  placeholder,
  value,
  onChange,
  icon,
  suffix,
  className = '',
}: InputProps) {
  return (
    <div className={`input-wrap ${className}`}>
      {icon && (
        <span className="material-symbols-rounded input-wrap__icon">{icon}</span>
      )}
      <input
        type={type}
        className="input-wrap__field"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {suffix && <div className="input-wrap__suffix">{suffix}</div>}
    </div>
  );
}
