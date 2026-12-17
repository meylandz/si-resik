import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GlobalNavbar from './components/GlobalNavbar';
import HeroSection from './components/HeroSection';
import ExploreSection from './components/ExploreSection';
import QuoteBannerSection from './components/QuoteBannerSection';
import FooterSection from './components/FooterSection';
import DetailModal from './components/DetailModal';
import DeteksiSection from './components/DeteksiSection';
import ProfilPage from './pages/ProfilPage';
import './App.css';

const HomePage = ({ onSelectDetail }) => (
  <>
    <HeroSection />
    <ExploreSection onSelectDetail={onSelectDetail} />
    <QuoteBannerSection />
  </>
);

function App() {
  const [activeDetail, setActiveDetail] = useState(null);

  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <div className="floating-main-card">
          <GlobalNavbar />
          <div className="main-card-body">
            <Routes>
              <Route path="/" element={<HomePage onSelectDetail={setActiveDetail} />} />
              <Route path="/deteksi" element={<DeteksiSection />} />
              <Route path="/profil" element={<ProfilPage />} />
            </Routes>
          </div>
          <FooterSection onOpenDetail={setActiveDetail} />
          <DetailModal detailId={activeDetail} onClose={() => setActiveDetail(null)} />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
