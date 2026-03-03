import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavHeader from '../../components/NavHeader';
import Button from '../../components/Button';
import Avatar from '../../components/Avatar';
import Card from '../../components/Card';
import { usePetStore } from '../../stores/petStore';
import './PetEditPage.css';

export default function PetEditPage() {
  const navigate = useNavigate();
  const { currentPet } = usePetStore();

  const [form, setForm] = useState({
    name: currentPet?.name || '',
    breed: currentPet?.breed || '',
    chipId: currentPet?.chipId || '',
    adoptDate: currentPet?.adoptDate || '',
    nextDeworm: currentPet?.nextDeworm || '',
    gender: '公',
    age: '2岁3个月',
    weight: '28.5',
    color: '金色',
    character: '温顺活泼',
    allergy: '无',
    note: '',
  });

  const update = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    // TODO: persist to store
    navigate(-1);
  };

  return (
    <div className="pet-edit">
      <NavHeader title="编辑宠物信息" showBack />

      {/* Avatar */}
      <div className="pet-edit__avatar-section">
        <div className="pet-edit__avatar-wrap">
          <Avatar size="2xl" />
          <button className="pet-edit__avatar-btn">
            <span className="material-symbols-rounded">photo_camera</span>
          </button>
        </div>
        <span className="pet-edit__avatar-hint">点击更换头像</span>
      </div>

      {/* Basic Info */}
      <Card padding="md" className="pet-edit__card">
        <h3 className="pet-edit__section-title">基本信息</h3>
        <div className="form-group">
          <label className="form-label">宠物名字</label>
          <input
            className="form-input"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">品种</label>
          <input
            className="form-input"
            value={form.breed}
            onChange={(e) => update('breed', e.target.value)}
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">性别</label>
            <div className="form-toggle">
              <button
                className={`form-toggle__btn ${form.gender === '公' ? 'form-toggle__btn--active' : ''}`}
                onClick={() => update('gender', '公')}
              >
                ♂ 公
              </button>
              <button
                className={`form-toggle__btn ${form.gender === '母' ? 'form-toggle__btn--active' : ''}`}
                onClick={() => update('gender', '母')}
              >
                ♀ 母
              </button>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">年龄</label>
            <input
              className="form-input"
              value={form.age}
              onChange={(e) => update('age', e.target.value)}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">体重 (kg)</label>
            <input
              className="form-input"
              type="number"
              value={form.weight}
              onChange={(e) => update('weight', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">毛色</label>
            <input
              className="form-input"
              value={form.color}
              onChange={(e) => update('color', e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Identification */}
      <Card padding="md" className="pet-edit__card">
        <h3 className="pet-edit__section-title">身份信息</h3>
        <div className="form-group">
          <label className="form-label">芯片号</label>
          <input
            className="form-input"
            value={form.chipId}
            onChange={(e) => update('chipId', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">领养日期</label>
          <input
            className="form-input"
            type="date"
            value={form.adoptDate}
            onChange={(e) => update('adoptDate', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">下次驱虫日期</label>
          <input
            className="form-input"
            type="date"
            value={form.nextDeworm}
            onChange={(e) => update('nextDeworm', e.target.value)}
          />
        </div>
      </Card>

      {/* Character & Health */}
      <Card padding="md" className="pet-edit__card">
        <h3 className="pet-edit__section-title">性格与健康</h3>
        <div className="form-group">
          <label className="form-label">性格特征</label>
          <input
            className="form-input"
            value={form.character}
            onChange={(e) => update('character', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">过敏信息</label>
          <input
            className="form-input"
            value={form.allergy}
            onChange={(e) => update('allergy', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">备注</label>
          <textarea
            className="form-textarea"
            value={form.note}
            onChange={(e) => update('note', e.target.value)}
            placeholder="添加其他备注信息..."
            rows={3}
          />
        </div>
      </Card>

      {/* Save */}
      <div className="pet-edit__actions">
        <Button variant="primary" size="lg" fullWidth onClick={handleSave}>
          保存修改
        </Button>
      </div>
    </div>
  );
}
