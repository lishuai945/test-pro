import { Outlet } from 'react-router-dom';
import TabBar from '../components/TabBar';
import './MainLayout.css';

export default function MainLayout() {
  return (
    <div className="main-layout">
      <main className="main-layout__content">
        <Outlet />
      </main>
      <TabBar />
    </div>
  );
}
