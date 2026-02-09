import React, { useState, useEffect } from 'react';
import Scene from './components/3d/Scene';
import HudOverlay from './components/UI/HudOverlay';

const App: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* 3D Background Layer */}
      <Scene />
      
      {/* 2D UI Layer */}
      <HudOverlay />
      
      {/* CRT Scanline / Noise Overlay (optional aesthetic) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-20 mix-blend-overlay"></div>
    </div>
  );
};

export default App;