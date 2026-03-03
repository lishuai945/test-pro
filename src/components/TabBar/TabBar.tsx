import { NavLink } from 'react-router-dom';
import './TabBar.css';

interface Tab {
  path: string;
  icon: string;
  label: string;
}

const tabs: Tab[] = [
  { path: '/pet', icon: 'home', label: '首页' },
  { path: '/shop', icon: 'storefront', label: '商城' },
  { path: '/community', icon: 'forum', label: '社区' },
  { path: '/profile', icon: 'person', label: '我的' },
];

export default function TabBar() {
  return (
    <nav className="tabbar">
      {tabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          className={({ isActive }) =>
            `tabbar__item ${isActive ? 'tabbar__item--active' : ''}`
          }
        >
          <span className="material-symbols-rounded tabbar__icon">{tab.icon}</span>
          <span className="tabbar__label">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
