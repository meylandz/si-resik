import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import GlobalNavbar from './components/GlobalNavbar';
import HeroSection from './components/HeroSection';
import ExploreSection from './components/ExploreSection';
import QuoteBannerSection from './components/QuoteBannerSection';
import FooterSection from './components/FooterSection';
import DetailModal from './components/DetailModal';
import DeteksiSection from './components/DeteksiSection';
import CameraResizeOverlay from './components/CameraResizeOverlay';
import RingkasanDetailModal from './components/RingkasanDetailModal';
import ProfilPage from './pages/ProfilPage';
import {
  DashboardLayout,
  DashboardRingkasanPage,
  DashboardGrafikPage,
  DashboardDistribusiPage,
  DashboardLogPage,
} from './pages/DashboardPages';
import DlhkProfilePage from './pages/DlhkProfilePage';
import TpaProfilePage from './pages/TpaProfilePage';
import './App.css';

const HomePage = ({ onSelectDetail }) => (
  <>
    <HeroSection />
    <ExploreSection onSelectDetail={onSelectDetail} />
    <QuoteBannerSection />
  </>
);

const AppContent = () => {
  const [activeDetail, setActiveDetail] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Kartu DLHK & TPA membuka halaman profil (Syahrul), sisanya tetap popup
  const handleOpenDetail = (id) => {
    if (id === 'dlhk') return navigate('/profil-dlhk#visi-misi');
    if (id === 'tpa') return navigate('/profil-tpa');
    setActiveDetail(id);
  };

  const hideFooter =
    location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/deteksi');

  return (
    <div className="app-wrapper">
      <div className="floating-main-card">
        <GlobalNavbar />
        <div className="main-card-body">
          <Routes>
            <Route path="/" element={<HomePage onSelectDetail={handleOpenDetail} />} />
            <Route path="/deteksi" element={<><DeteksiSection /><CameraResizeOverlay /><RingkasanDetailModal /></>} />
            <Route path="/profil" element={<ProfilPage />} />
            <Route path="/profil-dlhk" element={<DlhkProfilePage />} />
            <Route path="/profil-tpa" element={<TpaProfilePage />} />
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardRingkasanPage />} />
              <Route path="grafik" element={<DashboardGrafikPage />} />
              <Route path="distribusi" element={<DashboardDistribusiPage />} />
              <Route path="log" element={<DashboardLogPage />} />
            </Route>
          </Routes>
        </div>
        {!hideFooter && <FooterSection onOpenDetail={handleOpenDetail} />}
        <DetailModal detailId={activeDetail} onClose={() => setActiveDetail(null)} />
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;


