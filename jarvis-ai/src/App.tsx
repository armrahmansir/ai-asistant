import React from 'react';
import { ParticleBackground } from '@common/ParticleBackground';
import { TopBar } from '@layout/TopBar';
import { Sidebar } from '@layout/Sidebar';
import { QuickActionBar } from '@layout/QuickActionBar';
import { Dashboard } from '@pages/Dashboard';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-jarvis-bg overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 grid-background z-0" />
      <ParticleBackground />
      
      {/* Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-jarvis-navy/20 via-transparent to-jarvis-primary/5 z-0 pointer-events-none" />
      
      {/* Main Layout */}
      <div className="relative z-10">
        <TopBar />
        <Sidebar />
        
        <main className="transition-all duration-300">
          <Dashboard />
        </main>
        
        <QuickActionBar />
      </div>
    </div>
  );
};

export default App;
