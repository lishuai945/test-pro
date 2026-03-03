import './Avatar.css';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  online?: boolean;
  className?: string;
}

export default function Avatar({
  src,
  alt = '',
  size = 'md',
  online,
  className = '',
}: AvatarProps) {
  const classes = ['avatar', `avatar--${size}`, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {src ? (
        <img src={src} alt={alt} className="avatar__img" />
      ) : (
        <span className="material-symbols-rounded avatar__fallback">pets</span>
      )}
      {online !== undefined && (
        <span className={`avatar__status ${online ? 'avatar__status--online' : ''}`} />
      )}
    </div>
  );
}
