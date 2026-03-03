import { useNavigate } from 'react-router-dom';
import NavHeader from '../../components/NavHeader';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import { usePetStore } from '../../stores/petStore';
import './PetProfilePage.css';

const tabs = ['基本信息', '健康记录', '相册'];

export default function PetProfilePage() {
  const navigate = useNavigate();
  const { currentPet, healthRecords, photos, activeTab, setActiveTab } = usePetStore();

  if (!currentPet) return null;

  return (
    <div className="pet-profile">
      <NavHeader title="我的萌宠" showBack rightIcon="edit" rightAction={() => navigate('/pet/edit')} />

      <div className="pet-profile__hero">
        <Avatar size="2xl" />
        <h1 className="pet-profile__name">{currentPet.name}</h1>
        <p className="pet-profile__breed">{currentPet.breed}</p>
        <div className="pet-profile__badges">
          {currentPet.badges.map((b) => (
            <Badge key={b} variant="success" icon="check_circle">{b}</Badge>
          ))}
        </div>
      </div>

      <div className="pet-profile__tabs">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            className={`pet-profile__tab ${i === activeTab ? 'pet-profile__tab--active' : ''}`}
            onClick={() => setActiveTab(i)}
          >
            <span className="material-symbols-rounded">
              {i === 0 ? 'info' : i === 1 ? 'medical_services' : 'photo_library'}
            </span>
            {tab}
          </button>
        ))}
      </div>

      <div className="pet-profile__content">
        {activeTab === 0 && (
          <div className="pet-profile__info">
            <Card padding="md">
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-item__label">品种</span>
                  <span className="info-item__value">{currentPet.breed}</span>
                </div>
                <div className="info-item">
                  <span className="info-item__label">芯片号</span>
                  <span className="info-item__value">{currentPet.chipId}</span>
                </div>
                <div className="info-item">
                  <span className="info-item__label">领养日</span>
                  <span className="info-item__value">{currentPet.adoptDate}</span>
                </div>
                <div className="info-item">
                  <span className="info-item__label">下次驱虫</span>
                  <span className="info-item__value">{currentPet.nextDeworm}</span>
                </div>
              </div>
            </Card>

            <h3 className="section-title">近期动态</h3>
            {healthRecords.map((item, i) => (
              <Card key={i} padding="md" className="timeline-item">
                <div className="timeline-item__row">
                  <div className="timeline-item__icon" style={{ background: `${item.color}18` }}>
                    <span className="material-symbols-rounded" style={{ color: item.color }}>{item.icon}</span>
                  </div>
                  <div className="timeline-item__info">
                    <span className="timeline-item__title">{item.title}</span>
                    <span className="timeline-item__value">{item.value}</span>
                  </div>
                  <span className="timeline-item__time">{item.time}</span>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 1 && (
          <div className="pet-profile__health">
            <Card padding="md" className="health-stats">
              <div className="health-stat">
                <div className="health-stat__circle" style={{ '--progress': '85%' } as React.CSSProperties}>
                  <span className="health-stat__value">85</span>
                </div>
                <span className="health-stat__label">健康评分</span>
              </div>
              <div className="health-stat">
                <span className="health-stat__big">28.5</span>
                <span className="health-stat__unit">kg</span>
                <span className="health-stat__label">当前体重</span>
              </div>
              <div className="health-stat">
                <span className="health-stat__big">3</span>
                <span className="health-stat__unit">次</span>
                <span className="health-stat__label">本月就诊</span>
              </div>
            </Card>

            <h3 className="section-title">健康档案</h3>
            {healthRecords.map((item, i) => (
              <Card key={i} padding="md" className="timeline-item">
                <div className="timeline-item__row">
                  <div className="timeline-item__icon" style={{ background: `${item.color}18` }}>
                    <span className="material-symbols-rounded" style={{ color: item.color }}>{item.icon}</span>
                  </div>
                  <div className="timeline-item__info">
                    <span className="timeline-item__title">{item.title}</span>
                    <span className="timeline-item__value">{item.value}</span>
                  </div>
                  <span className="timeline-item__time">{item.time}</span>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 2 && (
          <div className="pet-profile__gallery">
            <div className="gallery-grid">
              {photos.map((p) => (
                <div key={p.id} className="gallery-item" style={{ backgroundColor: p.color }}>
                  <span className="material-symbols-rounded">image</span>
                </div>
              ))}
              <div className="gallery-item gallery-item--add">
                <span className="material-symbols-rounded">add_photo_alternate</span>
                <span>添加照片</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
