import React from 'react';
import HeroSection from './components/HeroSection';
import GununganSection from './components/GununganSection';
import TpaSection from './components/TpaSection';
import DeteksiSection from './components/DeteksiSection';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <HeroSection />
      <GununganSection />
      <TpaSection />
      <DeteksiSection />
    </div>
  );
}

export default App;