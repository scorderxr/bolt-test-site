import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import GhostCursor from '../../components/GhostCursor';
import JetReveal from '../../components/JetReveal';
import './Intro.css';

const Intro = () => {
  const navigate = useNavigate();
  const [isExiting, setIsExiting] = useState(false);
  const [showContent, setShowContent] = useState(false);

  // Show content after a brief delay for dramatic effect
  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleTransition = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    
    // Wait for fade animation then navigate to login
    setTimeout(() => {
      navigate('/login');
    }, 800);
  }, [isExiting, navigate]);

  // Handle keypress
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore modifier keys alone
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
      handleTransition();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleTransition]);

  // Handle click/touch
  const handleClick = () => {
    handleTransition();
  };

  return (
    <div 
      className={`intro ${isExiting ? 'intro--exiting' : ''} ${showContent ? 'intro--visible' : ''}`}
      onClick={handleClick}
    >
      {/* Layer 1: Background gradient */}
      <div className="intro__background">
        <div className="intro__gradient"></div>
        <div className="intro__grid"></div>
        <div className="intro__scanlines"></div>
      </div>

      {/* Layer 2: Hidden jet — revealed by cursor */}
      <JetReveal
        imageSrc="/jet.png"
        spotRadius={200}
        glowRadius={2.8}
        fadeSpeed={0.06}
        trailLength={30}
        trailFade={0.025}
        zIndex={2}
      />

      {/* Layer 3: Ghost cursor smoke effect — subtle, doesn't overpower jet */}
      <GhostCursor
        color="#4A9EC9"
        brightness={1.4}
        edgeIntensity={0}
        trailLength={40}
        inertia={0.6}
        grainIntensity={0.02}
        bloomStrength={0.15}
        bloomRadius={1.2}
        bloomThreshold={0.02}
        fadeDelayMs={2000}
        fadeDurationMs={2000}
        maxDevicePixelRatio={1}
        zIndex={5}
      />

      {/* Layer 4: Content */}
      <div className="intro__content">
        {/* Top corner decorations */}
        <div className="intro__corner intro__corner--tl"></div>
        <div className="intro__corner intro__corner--tr"></div>
        <div className="intro__corner intro__corner--bl"></div>
        <div className="intro__corner intro__corner--br"></div>

        {/* Main text */}
        <div className="intro__text">
          <div className="intro__status">
            <span className="intro__status-dot"></span>
            <span className="intro__status-text">SYSTEM ONLINE</span>
          </div>
          
          <h1 className="intro__title">
            <span className="intro__title-line">WELCOME TO</span>
            <span className="intro__title-main">AIR POWER</span>
            <span className="intro__title-sub">CENTRE OF EXCELLENCE</span>
          </h1>

          <div className="intro__divider">
            <span className="intro__divider-line"></span>
            <span className="intro__divider-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
              </svg>
            </span>
            <span className="intro__divider-line"></span>
          </div>

          <p className="intro__prompt">
            <span className="intro__prompt-bracket">[</span>
            <span className="intro__prompt-text">PRESS ANY KEY</span>
            <span className="intro__prompt-bracket">]</span>
          </p>

          <p className="intro__subtext">or click anywhere to continue</p>
        </div>

        {/* Bottom info */}
        <div className="intro__footer">
          <div className="intro__footer-item">
            <span className="intro__footer-label">VERSION</span>
            <span className="intro__footer-value">2.4.1</span>
          </div>
          <div className="intro__footer-item">
            <span className="intro__footer-label">STATUS</span>
            <span className="intro__footer-value intro__footer-value--active">OPERATIONAL</span>
          </div>
          <div className="intro__footer-item">
            <span className="intro__footer-label">CLEARANCE</span>
            <span className="intro__footer-value">LEVEL 5</span>
          </div>
        </div>
      </div>

      {/* Loading bar at bottom */}
      <div className="intro__loadbar">
        <div className="intro__loadbar-fill"></div>
      </div>
    </div>
  );
};

export default Intro;
