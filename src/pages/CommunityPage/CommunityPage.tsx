import Tag from '../../components/Tag';
import PostCard from '../../components/PostCard';
import Input from '../../components/Input';
import { useCommunityStore } from '../../stores/communityStore';
import './CommunityPage.css';

export default function CommunityPage() {
  const { categories, activeCategory, posts, setActiveCategory, toggleLike } = useCommunityStore();

  return (
    <div className="community-page">
      <div className="community-page__header">
        <h1 className="community-page__title">
          <span className="material-symbols-rounded filled" style={{ color: 'var(--color-primary)' }}>forum</span>
          PetPixel
        </h1>
        <button className="community-page__action">
          <span className="material-symbols-rounded">notifications</span>
        </button>
      </div>

      <div className="community-page__search">
        <Input icon="search" placeholder="搜索话题或用户..." />
      </div>

      <div className="community-page__tags">
        {categories.map((cat, i) => (
          <Tag
            key={cat}
            active={i === activeCategory}
            onClick={() => setActiveCategory(i)}
          >
            {cat}
          </Tag>
        ))}
      </div>

      <div className="community-page__create">
        <button className="create-post-btn">
          <span className="material-symbols-rounded">edit</span>
          发布新动态
        </button>
      </div>

      <div className="community-page__feed">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            username={post.username}
            time={post.time}
            tag={post.tag}
            content={post.content}
            likes={post.likes}
            comments={post.comments}
            liked={post.liked}
            onLike={() => toggleLike(post.id)}
          />
        ))}
      </div>
    </div>
  );
}
