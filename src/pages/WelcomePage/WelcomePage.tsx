import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import './WelcomePage.css';

interface Slide {
  icon: string;
  title: string;
  desc: string;
  color: string;
}

const slides: Slide[] = [
  {
    icon: 'diversity_3',
    title: '温馨的宠物社区',
    desc: '在这里找到志同道合的宠友，分享养宠心得。',
    color: '#2bee5b',
  },
  {
    icon: 'sports_tennis',
    title: '寻找最佳玩伴',
    desc: '发现周边最热门的宠物聚会，让毛孩子不再孤单。',
    color: '#4ea8f6',
  },
  {
    icon: 'photo_camera',
    title: '记录美好瞬间',
    desc: '随时随地上传照片视频，生成专属成长相册。',
    color: '#ffd93d',
  },
];

export default function WelcomePage() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((p) => (p + 1) % slides.length);
        setAnimating(false);
      }, 300);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <div className="welcome-page">
      <div className="welcome-page__bg">
        <div className="welcome-page__circle welcome-page__circle--1" />
        <div className="welcome-page__circle welcome-page__circle--2" />
        <div className="welcome-page__circle welcome-page__circle--3" />
      </div>

      <div className="welcome-page__logo">
        <span className="material-symbols-rounded filled">pets</span>
        <span>萌宠之家</span>
      </div>

      <div className="welcome-page__carousel">
        <div className={`welcome-page__slide ${animating ? 'welcome-page__slide--exit' : 'welcome-page__slide--enter'}`}>
          <div className="welcome-page__icon-wrap" style={{ background: `${slide.color}18` }}>
            <span className="material-symbols-rounded filled" style={{ color: slide.color, fontSize: 56 }}>
              {slide.icon}
            </span>
          </div>
          <h2 className="welcome-page__slide-title">{slide.title}</h2>
          <p className="welcome-page__slide-desc">{slide.desc}</p>
        </div>

        <div className="welcome-page__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`welcome-page__dot ${i === current ? 'welcome-page__dot--active' : ''}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>

      <div className="welcome-page__bottom">
        <h1 className="welcome-page__title">欢迎来到萌宠之家</h1>
        <p className="welcome-page__subtitle">
          加入我们，给毛孩子最好的关爱。<br />注册即享新人大礼包！
        </p>

        <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/pet')}>
          立即开始
        </Button>
        <Button variant="outline" size="lg" fullWidth onClick={() => navigate('/pet')}>
          已有账号？登录
        </Button>

        <p className="welcome-page__terms">
          登录即代表您同意我们的 <a href="#">用户协议</a> 和 <a href="#">隐私政策</a>
        </p>
      </div>
    </div>
  );
}
