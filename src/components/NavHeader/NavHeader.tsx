import { useNavigate } from 'react-router-dom';
import './NavHeader.css';

interface NavHeaderProps {
  title?: string;
  showBack?: boolean;
  rightIcon?: string;
  rightAction?: () => void;
  transparent?: boolean;
  className?: string;
}

export default function NavHeader({
  title,
  showBack = false,
  rightIcon,
  rightAction,
  transparent = false,
  className = '',
}: NavHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className={`nav-header ${transparent ? 'nav-header--transparent' : ''} ${className}`}>
      <div className="nav-header__left">
        {showBack && (
          <button className="nav-header__back" onClick={() => navigate(-1)}>
            <span className="material-symbols-rounded">arrow_back</span>
          </button>
        )}
      </div>
      {title && <h1 className="nav-header__title">{title}</h1>}
      <div className="nav-header__right">
        {rightIcon && (
          <button className="nav-header__action" onClick={rightAction}>
            <span className="material-symbols-rounded">{rightIcon}</span>
          </button>
        )}
      </div>
    </header>
  );
}
