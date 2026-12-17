import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import GlobalNavbar from './components/GlobalNavbar';
import HeroSection from './components/HeroSection';
import ExploreSection from './components/ExploreSection';
import QuoteBannerSection from './components/QuoteBannerSection';
import FooterSection from './components/FooterSection';
import DetailModal from './components/DetailModal';
import DeteksiSection from './components/DeteksiSection';
import ProfilPage from './pages/ProfilPage';
import DashboardPage from './pages/DashboardPage';
import './App.css';

const HomePage = ({ onSelectDetail }) => (
  <>
    <HeroSection />
    <ExploreSection onSelectDetail={onSelectDetail} />
    <QuoteBannerSection />
  </>
);

function AppLayout() {
  const [activeDetail, setActiveDetail] = useState(null);
  const location = useLocation();
  const isCleanLayout =
    location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/deteksi');

  if (isCleanLayout) {
    return (
      <div className="sr-clean-shell">
        <GlobalNavbar />
        <Routes>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/deteksi" element={<DeteksiSection />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <div className="floating-main-card">
        <GlobalNavbar />
        <div className="main-card-body">
          <Routes>
            <Route path="/" element={<HomePage onSelectDetail={setActiveDetail} />} />
            <Route path="/profil" element={<ProfilPage />} />
          </Routes>
        </div>
        <FooterSection onOpenDetail={setActiveDetail} />
        <DetailModal detailId={activeDetail} onClose={() => setActiveDetail(null)} />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
