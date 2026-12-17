import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import GlobalNavbar from './components/GlobalNavbar';
import HeroSection from './components/HeroSection';
import ExploreSection from './components/ExploreSection';
import QuoteBannerSection from './components/QuoteBannerSection';
import FooterSection from './components/FooterSection';
import DetailModal from './components/DetailModal';
import DeteksiSection from './components/DeteksiSection';
import ProfilPage from './pages/ProfilPage';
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

function AppContent() {
  const [activeDetail, setActiveDetail] = useState(null);
  const navigate = useNavigate();

  const handleOpenDetail = (id) => {
    if (id === 'dlhk') {
      navigate('/profil-dlhk#visi-misi');
      return;
    }
    if (id === 'tpa') {
      navigate('/profil-tpa');
      return;
    }
    // 'tentang' dan 'motto' tampil sebagai popup DetailModal
    setActiveDetail(id);
  };

  return (
    <div className="app-wrapper">
      <div className="floating-main-card">
        <GlobalNavbar />
        <div className="main-card-body">
          <Routes>
            <Route path="/" element={<HomePage onSelectDetail={handleOpenDetail} />} />
            <Route path="/deteksi" element={<DeteksiSection />} />
            <Route path="/profil" element={<ProfilPage />} />
            <Route path="/profil-dlhk" element={<DlhkProfilePage />} />
            <Route path="/profil-tpa" element={<TpaProfilePage />} />
          </Routes>
        </div>
        <FooterSection onOpenDetail={handleOpenDetail} />
        <DetailModal detailId={activeDetail} onClose={() => setActiveDetail(null)} />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;