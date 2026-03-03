import { useNavigate } from 'react-router-dom';
import Input from '../../components/Input';
import Card from '../../components/Card';
import ProductCard from '../../components/ProductCard';
import { useShopStore } from '../../stores/shopStore';
import './ShopPage.css';

export default function ShopPage() {
  const navigate = useNavigate();
  const { categories, recommended, trending, searchValue, setSearchValue } = useShopStore();

  return (
    <div className="shop-page">
      <div className="shop-page__header">
        <h1 className="shop-page__title">
          <span className="material-symbols-rounded filled" style={{ color: 'var(--color-primary)' }}>pets</span>
          萌宠商城
        </h1>
        <button className="shop-page__cart">
          <span className="material-symbols-rounded">shopping_cart</span>
          <span className="shop-page__cart-badge">3</span>
        </button>
      </div>

      <div className="shop-page__search">
        <Input
          icon="search"
          placeholder="搜索宠物用品..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>

      <div className="shop-page__banners">
        <Card padding="none" className="shop-banner shop-banner--main">
          <div className="shop-banner__content">
            <span className="shop-banner__tag">限时特惠</span>
            <h2 className="shop-banner__title">夏季狗狗系列</h2>
            <p className="shop-banner__desc">清凉一夏，全场低至6折</p>
          </div>
        </Card>
        <Card padding="none" className="shop-banner shop-banner--sub">
          <div className="shop-banner__content shop-banner__content--small">
            <span className="shop-banner__tag shop-banner__tag--warm">7折优惠</span>
            <h3 className="shop-banner__title-sm">有机食品</h3>
          </div>
        </Card>
      </div>

      <div className="shop-page__section">
        <div className="shop-page__section-header">
          <h3 className="shop-page__section-title">商品分类</h3>
          <button className="shop-page__see-all">
            查看全部
            <span className="material-symbols-rounded">chevron_right</span>
          </button>
        </div>
        <div className="category-grid">
          {categories.map((cat) => (
            <button key={cat.name} className="category-item">
              <div className="category-item__icon" style={{ background: `${cat.color}14` }}>
                <span className="material-symbols-rounded" style={{ color: cat.color }}>{cat.icon}</span>
              </div>
              <span className="category-item__name">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="shop-page__section">
        <div className="shop-page__section-header">
          <h3 className="shop-page__section-title">为您推荐</h3>
        </div>
        <div className="product-grid">
          {recommended.map((p) => (
            <ProductCard key={p.id} name={p.name} description={p.description} price={p.price} onClick={() => navigate(`/shop/${p.id}`)} />
          ))}
        </div>
      </div>

      <div className="shop-page__section">
        <div className="shop-page__section-header">
          <h3 className="shop-page__section-title">当下热门</h3>
        </div>
        <div className="trending-scroll">
          {trending.map((p) => (
            <div key={p.id} className="trending-item">
              <ProductCard name={p.name} price={p.price} onClick={() => navigate(`/shop/${p.id}`)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
