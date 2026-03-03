import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import WelcomePage from './pages/WelcomePage';
import PetProfilePage from './pages/PetProfilePage';
import PetEditPage from './pages/PetEditPage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CommunityPage from './pages/CommunityPage';
import PostDetailPage from './pages/PostDetailPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route element={<MainLayout />}>
          <Route path="/pet" element={<PetProfilePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        {/* Detail pages (no TabBar) */}
        <Route path="/pet/edit" element={<PetEditPage />} />
        <Route path="/shop/:id" element={<ProductDetailPage />} />
        <Route path="/community/:id" element={<PostDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
