import { useParams, useNavigate } from 'react-router-dom';
import NavHeader from '../../components/NavHeader';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import { useShopStore } from '../../stores/shopStore';
import './ProductDetailPage.css';

const specs = [
  { label: '材质', value: '优质皮革 + 不锈钢扣' },
  { label: '尺寸', value: 'S / M / L / XL' },
  { label: '颜色', value: '棕色 / 黑色 / 酒红' },
  { label: '适用', value: '中大型犬' },
  { label: '重量', value: '180g' },
];

const reviews = [
  { user: '柯基妈妈', rating: 5, time: '3天前', content: '质量很好，做工精细，小柯基戴上非常帅气！牵引感很舒服。' },
  { user: '金毛爸爸', rating: 5, time: '1周前', content: '第二次回购了，上一条用了一年多才坏，性价比很高。' },
  { user: '泰迪小主', rating: 4, time: '2周前', content: '颜色好看，就是S码对泰迪来说还是有点大了。' },
];

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { recommended, trending } = useShopStore();

  const product = [...recommended, ...trending].find((p) => p.id === id);

  if (!product) {
    return (
      <div className="product-detail">
        <NavHeader title="商品详情" showBack />
        <div className="product-detail__empty">
          <span className="material-symbols-rounded" style={{ fontSize: 64, color: 'var(--color-text-tertiary)' }}>
            shopping_bag
          </span>
          <p>商品不存在</p>
          <Button variant="primary" onClick={() => navigate('/shop')}>返回商城</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <NavHeader title="商品详情" showBack rightIcon="share" />

      {/* Product Image */}
      <div className="product-detail__image">
        <div className="product-detail__image-placeholder">
          <span className="material-symbols-rounded">shopping_bag</span>
        </div>
        <div className="product-detail__image-dots">
          <span className="product-detail__image-dot product-detail__image-dot--active" />
          <span className="product-detail__image-dot" />
          <span className="product-detail__image-dot" />
        </div>
      </div>

      {/* Price & Name */}
      <div className="product-detail__header">
        <div className="product-detail__price-row">
          <span className="product-detail__price">¥{product.price}</span>
          {product.originalPrice && (
            <span className="product-detail__original">¥{product.originalPrice}</span>
          )}
          <Badge variant="danger" size="sm">限时优惠</Badge>
        </div>
        <h1 className="product-detail__name">{product.name}</h1>
        {product.description && (
          <p className="product-detail__desc">{product.description}</p>
        )}
        <div className="product-detail__stats">
          <span>月销 2.3k</span>
          <span>·</span>
          <span>98% 好评</span>
          <span>·</span>
          <span>收藏 856</span>
        </div>
      </div>

      {/* Promo */}
      <Card padding="md" className="product-detail__promo">
        <div className="promo-row">
          <Badge variant="danger" size="sm">满减</Badge>
          <span className="promo-text">满199减20，满299减50</span>
        </div>
        <div className="promo-row">
          <Badge variant="warning" size="sm">券</Badge>
          <span className="promo-text">新人专享 15 元优惠券</span>
        </div>
      </Card>

      {/* Specs */}
      <Card padding="md" className="product-detail__specs">
        <h3 className="section-title-sm">商品规格</h3>
        <div className="specs-grid">
          {specs.map((s) => (
            <div key={s.label} className="spec-item">
              <span className="spec-item__label">{s.label}</span>
              <span className="spec-item__value">{s.value}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Reviews */}
      <Card padding="md" className="product-detail__reviews">
        <div className="reviews-header">
          <h3 className="section-title-sm">用户评价 (128)</h3>
          <button className="reviews-more">
            查看全部 <span className="material-symbols-rounded">chevron_right</span>
          </button>
        </div>
        <div className="reviews-list">
          {reviews.map((r, i) => (
            <div key={i} className="review-item">
              <div className="review-item__header">
                <span className="review-item__user">{r.user}</span>
                <div className="review-item__stars">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <span key={j} className="material-symbols-rounded filled" style={{ fontSize: 14, color: '#ffd93d' }}>star</span>
                  ))}
                </div>
                <span className="review-item__time">{r.time}</span>
              </div>
              <p className="review-item__content">{r.content}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Bottom Bar */}
      <div className="product-detail__bottom">
        <button className="product-detail__bottom-icon">
          <span className="material-symbols-rounded">storefront</span>
          <span>店铺</span>
        </button>
        <button className="product-detail__bottom-icon">
          <span className="material-symbols-rounded">chat_bubble_outline</span>
          <span>客服</span>
        </button>
        <button className="product-detail__bottom-icon">
          <span className="material-symbols-rounded">favorite_border</span>
          <span>收藏</span>
        </button>
        <Button variant="outline" size="md" className="product-detail__cart-btn">
          加入购物车
        </Button>
        <Button variant="primary" size="md" className="product-detail__buy-btn">
          立即购买
        </Button>
      </div>
    </div>
  );
}
