import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="landing">
      {/* Animated Background */}
      <div className="landing__bg">
        <div className="landing__grid"></div>
        <div className="landing__radar-sweep"></div>
        <div className="landing__concentric"></div>
        <div className="landing__concentric"></div>
        <div className="landing__concentric"></div>
        <div className="landing__concentric"></div>
        <div className="landing__crosshair"></div>
        
        {/* Floating blips */}
        <div className="landing__blips">
          <div className="landing__blip"></div>
          <div className="landing__blip"></div>
          <div className="landing__blip"></div>
          <div className="landing__blip"></div>
          <div className="landing__blip"></div>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="landing__corner landing__corner--tl"></div>
      <div className="landing__corner landing__corner--tr"></div>
      <div className="landing__corner landing__corner--bl"></div>
      <div className="landing__corner landing__corner--br"></div>

      {/* PAF Logo - Top Center */}
      <div className="landing__logo-container">
        <div className="landing__logo-glow"></div>
        <img 
          src="/paf-logo.png" 
          alt="Pakistan Air Force" 
          className="landing__logo"
        />
        <div className="landing__logo-ring"></div>
        <div className="landing__logo-ring landing__logo-ring--delayed"></div>
      </div>

      {/* Main Content */}
      <div className="landing__content">
        <div className="landing__badge">
          <span className="landing__badge-dot"></span>
          System Online — Secure Connection
        </div>
        
        <h1 className="landing__title">
          Aviation <span className="landing__title-accent">Ops</span>
          <br />
          Command
        </h1>
        
        <p className="landing__subtitle">
          Tactical Operations Dashboard
        </p>

        <div className="landing__actions">
          <button 
            className="landing__cta landing__cta--primary"
            onClick={() => navigate('/dashboard')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            Enter Dashboard
          </button>
          
          <button 
            className="landing__cta landing__cta--secondary"
            onClick={() => navigate('/team')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            View Team
          </button>
          
          <button 
            className="landing__cta landing__cta--ghost"
            onClick={() => navigate('/flight-plan')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="7.5 4.21 12 6.81 16.5 4.21" />
              <polyline points="7.5 19.79 7.5 14.6 3 12" />
              <polyline points="21 12 16.5 14.6 16.5 19.79" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
            Open Flight Plan
          </button>
        </div>
      </div>

      {/* Version tag */}
      <div className="landing__version">v2.4.1-TACTICAL</div>
    </div>
  );
};

export default Landing;
