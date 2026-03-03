import Avatar from '../Avatar';
import './PostCard.css';

interface PostCardProps {
  avatar?: string;
  username: string;
  time: string;
  tag?: string;
  content?: string;
  image?: string;
  likes?: number;
  comments?: number;
  liked?: boolean;
  onLike?: (e?: React.MouseEvent) => void;
  className?: string;
}

export default function PostCard({
  avatar,
  username,
  time,
  tag,
  content,
  image,
  likes = 0,
  comments = 0,
  liked = false,
  onLike,
  className = '',
}: PostCardProps) {
  return (
    <article className={`post-card ${className}`}>
      <div className="post-card__header">
        <Avatar src={avatar} size="md" />
        <div className="post-card__meta">
          <span className="post-card__username">{username}</span>
          <span className="post-card__time">
            {time}
            {tag && <span className="post-card__tag"> • {tag}</span>}
          </span>
        </div>
        <button className="post-card__more">
          <span className="material-symbols-rounded">more_horiz</span>
        </button>
      </div>

      {content && <p className="post-card__content">{content}</p>}

      {image && (
        <div className="post-card__image">
          <img src={image} alt="" />
        </div>
      )}

      <div className="post-card__actions">
        <button
          className={`post-card__action ${liked ? 'post-card__action--liked' : ''}`}
          onClick={onLike}
        >
          <span className="material-symbols-rounded">{liked ? 'favorite' : 'favorite_border'}</span>
          <span>{likes || ''}</span>
        </button>
        <button className="post-card__action">
          <span className="material-symbols-rounded">chat_bubble_outline</span>
          <span>{comments || ''}</span>
        </button>
        <button className="post-card__action">
          <span className="material-symbols-rounded">share</span>
        </button>
      </div>
    </article>
  );
}
