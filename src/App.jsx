import React from 'react';
import HeroSection from './components/HeroSection';
import GununganSection from './components/GununganSection';
import TpaSection from './components/TpaSection';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <HeroSection />
      <GununganSection />
      <TpaSection />
    </div>
  );
}

export default App;