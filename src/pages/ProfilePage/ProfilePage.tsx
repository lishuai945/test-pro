import { useNavigate } from 'react-router-dom';
import Avatar from '../../components/Avatar';
import Card from '../../components/Card';
import { useUserStore } from '../../stores/userStore';
import type { OrderTab, ServiceItem } from '../../types';
import './ProfilePage.css';

const orders: OrderTab[] = [
  { icon: 'account_balance_wallet', label: '待付款' },
  { icon: 'local_shipping', label: '待发货' },
  { icon: 'inventory_2', label: '待收货' },
  { icon: 'rate_review', label: '待评价' },
  { icon: 'sync_alt', label: '退换/售后' },
];

const services: ServiceItem[] = [
  { icon: 'favorite', label: '我的收藏', color: '#ff6b6b' },
  { icon: 'location_on', label: '收货地址', color: '#4ea8f6' },
  { icon: 'support_agent', label: '联系客服', color: '#2bee5b' },
  { icon: 'card_giftcard', label: '邀请有礼', color: '#ffd93d' },
  { icon: 'health_and_safety', label: '健康档案', color: '#a78bfa' },
  { icon: 'article', label: '我的帖子', color: '#ff9a8b' },
  { icon: 'help', label: '帮助中心', color: '#9ca3af' },
  { icon: 'settings', label: '设置', color: '#6b7280' },
];

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user } = useUserStore();

  const stats = [
    { value: user.stats.points, label: '积分' },
    { value: user.stats.coupons, label: '优惠券' },
    { value: user.stats.following, label: '关注' },
    { value: user.stats.footprints, label: '足迹' },
  ];

  return (
    <div className="profile-page">
      <div className="profile-page__header">
        <div className="profile-page__user">
          <Avatar size="xl" />
          <div className="profile-page__user-info">
            <h1 className="profile-page__name">{user.name}</h1>
            <p className="profile-page__id">ID: {user.id}</p>
          </div>
          <button className="profile-page__qr">
            <span className="material-symbols-rounded">qr_code</span>
          </button>
        </div>

        <div className="profile-page__stats">
          {stats.map((s) => (
            <div key={s.label} className="profile-stat">
              <span className="profile-stat__value">{s.value}</span>
              <span className="profile-stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="profile-page__body">
        <Card padding="md" className="vip-card">
          <div className="vip-card__row">
            <div className="vip-card__info">
              <div className="vip-card__title">
                <span className="material-symbols-rounded filled" style={{ color: '#ffd93d', fontSize: 20 }}>diamond</span>
                <span>Plus 会员</span>
              </div>
              <p className="vip-card__desc">本月已省 ¥45.00，开通享更多权益</p>
            </div>
            <button className="vip-card__btn">开通</button>
          </div>
        </Card>

        <Card padding="md" className="my-pets-card" onClick={() => navigate('/pet')}>
          <div className="my-pets-card__row">
            <span className="material-symbols-rounded filled" style={{ color: 'var(--color-primary)' }}>pets</span>
            <span className="my-pets-card__title">我的萌宠</span>
            <span className="material-symbols-rounded" style={{ color: 'var(--color-text-tertiary)' }}>chevron_right</span>
          </div>
        </Card>

        <Card padding="md">
          <h3 className="section-title-sm">我的订单</h3>
          <div className="order-grid">
            {orders.map((o) => (
              <button key={o.label} className="order-item">
                <span className="material-symbols-rounded">{o.icon}</span>
                <span>{o.label}</span>
              </button>
            ))}
          </div>
        </Card>

        <Card padding="md">
          <h3 className="section-title-sm">更多服务</h3>
          <div className="service-grid">
            {services.map((s) => (
              <button key={s.label} className="service-item">
                <div className="service-item__icon" style={{ background: `${s.color}14` }}>
                  <span className="material-symbols-rounded" style={{ color: s.color }}>{s.icon}</span>
                </div>
                <span className="service-item__label">{s.label}</span>
              </button>
            ))}
          </div>
        </Card>

        <Card padding="none" className="promo-card">
          <div className="promo-card__content">
            <div className="promo-card__text">
              <h4>🎉 新春萌宠节</h4>
              <p>全场零食 2 件 8 折起</p>
            </div>
            <button className="promo-card__btn">去看看</button>
          </div>
        </Card>
      </div>
    </div>
  );
}
