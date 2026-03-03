import { useParams, useNavigate } from 'react-router-dom';
import NavHeader from '../../components/NavHeader';
import Avatar from '../../components/Avatar';
import Button from '../../components/Button';
import { useCommunityStore } from '../../stores/communityStore';
import './PostDetailPage.css';

interface Comment {
  id: number;
  user: string;
  time: string;
  content: string;
  likes: number;
}

const mockComments: Comment[] = [
  { id: 1, user: '猫咪控', time: '30分钟前', content: '太可爱了！我家猫也喜欢追飞盘 😆', likes: 12 },
  { id: 2, user: '宠物营养师', time: '1小时前', content: '运动完记得给狗狗补充水分哦～', likes: 8 },
  { id: 3, user: '柴犬的快乐', time: '2小时前', content: '请问是哪个公园？我也想带我家柴犬去', likes: 5 },
  { id: 4, user: '萌宠达人', time: '3小时前', content: '上次在公园见到一只柯基，超级活泼！', likes: 3 },
];

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { posts, toggleLike } = useCommunityStore();

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="post-detail">
        <NavHeader title="帖子详情" showBack />
        <div className="post-detail__empty">
          <span className="material-symbols-rounded" style={{ fontSize: 64, color: 'var(--color-text-tertiary)' }}>
            article
          </span>
          <p>帖子不存在</p>
          <Button variant="primary" onClick={() => navigate('/community')}>返回社区</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="post-detail">
      <NavHeader title="帖子详情" showBack rightIcon="more_horiz" />

      {/* Author */}
      <div className="post-detail__author">
        <Avatar size="lg" />
        <div className="post-detail__author-info">
          <span className="post-detail__author-name">{post.username}</span>
          <span className="post-detail__author-time">{post.time}</span>
        </div>
        <Button variant="primary" size="sm">+ 关注</Button>
      </div>

      {/* Content */}
      <div className="post-detail__content">
        {post.tag && (
          <span className="post-detail__tag">#{post.tag}</span>
        )}
        <p className="post-detail__text">{post.content}</p>
      </div>

      {/* Stats */}
      <div className="post-detail__stats">
        <span>{post.likes} 赞</span>
        <span>·</span>
        <span>{post.comments} 评论</span>
        <span>·</span>
        <span>26 转发</span>
      </div>

      {/* Actions */}
      <div className="post-detail__actions">
        <button
          className={`post-detail__action ${post.liked ? 'post-detail__action--liked' : ''}`}
          onClick={() => toggleLike(post.id)}
        >
          <span className="material-symbols-rounded">
            {post.liked ? 'favorite' : 'favorite_border'}
          </span>
          <span>点赞</span>
        </button>
        <button className="post-detail__action">
          <span className="material-symbols-rounded">chat_bubble_outline</span>
          <span>评论</span>
        </button>
        <button className="post-detail__action">
          <span className="material-symbols-rounded">share</span>
          <span>转发</span>
        </button>
        <button className="post-detail__action">
          <span className="material-symbols-rounded">bookmark_border</span>
          <span>收藏</span>
        </button>
      </div>

      {/* Comments */}
      <div className="post-detail__comments">
        <h3 className="post-detail__comments-title">
          评论 ({mockComments.length})
        </h3>
        <div className="comments-list">
          {mockComments.map((c) => (
            <div key={c.id} className="comment-item">
              <Avatar size="sm" />
              <div className="comment-item__body">
                <div className="comment-item__header">
                  <span className="comment-item__user">{c.user}</span>
                  <span className="comment-item__time">{c.time}</span>
                </div>
                <p className="comment-item__content">{c.content}</p>
                <div className="comment-item__actions">
                  <button className="comment-item__like">
                    <span className="material-symbols-rounded">favorite_border</span>
                    {c.likes}
                  </button>
                  <button className="comment-item__reply">回复</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comment Input */}
      <div className="post-detail__input-bar">
        <div className="post-detail__input-wrap">
          <span className="material-symbols-rounded">mood</span>
          <input placeholder="写评论..." className="post-detail__input" />
        </div>
        <Button variant="primary" size="sm">发送</Button>
      </div>
    </div>
  );
}
