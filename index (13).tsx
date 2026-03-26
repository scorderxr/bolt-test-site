/* Landing Page - Cinematic Entry Point */

.landing {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: var(--bg);
}

/* Animated background with radar sweep */
.landing__bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.landing__grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(var(--line-dim) 1px, transparent 1px),
    linear-gradient(90deg, var(--line-dim) 1px, transparent 1px);
  background-size: 60px 60px;
  opacity: 0.5;
}

.landing__radar-sweep {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 200vmax;
  height: 200vmax;
  transform: translate(-50%, -50%);
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    transparent 340deg,
    var(--accent-dim) 355deg,
    var(--accent-glow) 360deg
  );
  animation: radar-spin 6s linear infinite;
  opacity: 0.4;
}

@keyframes radar-spin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

.landing__concentric {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80vmin;
  height: 80vmin;
  border: 1px solid var(--line);
  border-radius: 50%;
  opacity: 0.3;
}

.landing__concentric:nth-child(2) { width: 60vmin; height: 60vmin; }
.landing__concentric:nth-child(3) { width: 40vmin; height: 40vmin; }
.landing__concentric:nth-child(4) { width: 20vmin; height: 20vmin; }

.landing__crosshair {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.landing__crosshair::before,
.landing__crosshair::after {
  content: '';
  position: absolute;
  background: var(--line);
}

.landing__crosshair::before {
  width: 100vw;
  height: 1px;
  top: 0;
  left: -50vw;
}

.landing__crosshair::after {
  width: 1px;
  height: 100vh;
  top: -50vh;
  left: 0;
}

/* Floating blips */
.landing__blips {
  position: absolute;
  inset: 0;
}

.landing__blip {
  position: absolute;
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: 50%;
  box-shadow: 0 0 10px var(--accent-glow), 0 0 20px var(--accent-glow);
  animation: blip-pulse 2s ease-in-out infinite;
}

.landing__blip::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 20px;
  border: 1px solid var(--accent);
  border-radius: 50%;
  animation: blip-ring 2s ease-out infinite;
}

@keyframes blip-pulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.2); }
}

@keyframes blip-ring {
  0% { width: 8px; height: 8px; opacity: 1; }
  100% { width: 40px; height: 40px; opacity: 0; }
}

.landing__blip:nth-child(1) { top: 20%; left: 15%; animation-delay: 0s; }
.landing__blip:nth-child(2) { top: 30%; right: 20%; animation-delay: 0.5s; }
.landing__blip:nth-child(3) { bottom: 25%; left: 25%; animation-delay: 1s; }
.landing__blip:nth-child(4) { bottom: 35%; right: 15%; animation-delay: 1.5s; }
.landing__blip:nth-child(5) { top: 45%; left: 8%; animation-delay: 0.7s; }

/* Content - moved to bottom of file with logo spacing */

.landing__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: var(--panel);
  border: 1px solid var(--line);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: var(--space-lg);
  animation: badge-glow 2s ease-in-out infinite;
}

@keyframes badge-glow {
  0%, 100% { box-shadow: 0 0 10px var(--accent-dim); }
  50% { box-shadow: 0 0 20px var(--accent-glow); }
}

.landing__badge-dot {
  width: 6px;
  height: 6px;
  background: var(--accent);
  border-radius: 50%;
  animation: dot-blink 1s ease-in-out infinite;
}

@keyframes dot-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.landing__title {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 700;
  color: var(--text);
  text-transform: uppercase;
  letter-spacing: 4px;
  line-height: 1.1;
  margin-bottom: var(--space-md);
  text-shadow: 0 0 40px var(--accent-dim);
}

.landing__title-accent {
  color: var(--accent);
  position: relative;
}

.landing__subtitle {
  font-family: var(--font-mono);
  font-size: var(--text-lg);
  color: var(--muted);
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: var(--space-2xl);
}

/* CTA Buttons */
.landing__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-md);
}

.landing__cta {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-xl);
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  border: none;
  cursor: pointer;
  transition: all var(--transition-normal);
  clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
}

.landing__cta--primary {
  background: var(--accent);
  color: var(--bg);
}

.landing__cta--primary:hover {
  background: #3ffbb5;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px var(--accent-glow);
}

.landing__cta--secondary {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--line);
}

.landing__cta--secondary:hover {
  background: var(--panel);
  border-color: var(--accent);
  color: var(--accent);
}

.landing__cta--ghost {
  background: transparent;
  color: var(--muted);
  padding: var(--space-md) var(--space-lg);
}

.landing__cta--ghost:hover {
  color: var(--accent);
}

/* Corner decorations */
.landing__corner {
  position: absolute;
  width: 60px;
  height: 60px;
  border: 2px solid var(--accent);
  opacity: 0.5;
}

.landing__corner--tl {
  top: var(--space-xl);
  left: var(--space-xl);
  border-right: none;
  border-bottom: none;
}

.landing__corner--tr {
  top: var(--space-xl);
  right: var(--space-xl);
  border-left: none;
  border-bottom: none;
}

.landing__corner--bl {
  bottom: var(--space-xl);
  left: var(--space-xl);
  border-right: none;
  border-top: none;
}

.landing__corner--br {
  bottom: var(--space-xl);
  right: var(--space-xl);
  border-left: none;
  border-top: none;
}

/* Version tag */
.landing__version {
  position: absolute;
  bottom: var(--space-xl);
  right: var(--space-xl);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--muted);
  opacity: 0.5;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .landing__radar-sweep,
  .landing__blip,
  .landing__blip::before,
  .landing__badge {
    animation: none;
  }
  
  .landing__blip {
    opacity: 0.6;
  }
}

/* Mobile responsive */
@media (max-width: 768px) {
  .landing__actions {
    flex-direction: column;
    align-items: stretch;
  }
  
  .landing__cta {
    justify-content: center;
  }
  
  .landing__corner {
    width: 40px;
    height: 40px;
  }
}

/* ===== PAF LOGO - TOP CENTER ===== */
.landing__logo-container {
  position: absolute;
  top: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.landing__logo {
  width: 120px;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 0 20px rgba(74, 158, 201, 0.4)) drop-shadow(0 5px 15px rgba(0, 0, 0, 0.3));
  animation: logoFloat 4s ease-in-out infinite;
  position: relative;
  z-index: 2;
  /* Use mix-blend-mode to handle non-transparent background */
  mix-blend-mode: lighten;
}

@keyframes logoFloat {
  0%, 100% { 
    transform: translateY(0); 
    filter: drop-shadow(0 0 20px rgba(74, 158, 201, 0.4)) drop-shadow(0 5px 15px rgba(0, 0, 0, 0.3));
  }
  50% { 
    transform: translateY(-8px); 
    filter: drop-shadow(0 0 30px rgba(74, 158, 201, 0.6)) drop-shadow(0 10px 20px rgba(0, 0, 0, 0.4));
  }
}

.landing__logo-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, rgba(74, 158, 201, 0.2) 0%, rgba(74, 158, 201, 0.05) 40%, transparent 70%);
  border-radius: 50%;
  z-index: 1;
  animation: glowPulse 3s ease-in-out infinite;
}

@keyframes glowPulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
}

.landing__logo-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 140px;
  height: 140px;
  border: 1px solid rgba(74, 158, 201, 0.4);
  border-radius: 50%;
  z-index: 0;
  animation: ringExpand 3s ease-out infinite;
}

.landing__logo-ring--delayed {
  animation-delay: 1.5s;
}

@keyframes ringExpand {
  0% { 
    width: 100px; 
    height: 100px; 
    opacity: 0.8; 
    border-color: rgba(74, 158, 201, 0.6);
  }
  100% { 
    width: 200px; 
    height: 200px; 
    opacity: 0; 
    border-color: rgba(74, 158, 201, 0);
  }
}

/* Adjust content to make room for logo */
.landing__content {
  position: relative;
  z-index: 10;
  text-align: center;
  max-width: 800px;
  padding: var(--space-xl);
  padding-top: 180px; /* Space for logo */
}

/* Mobile responsive for logo */
@media (max-width: 768px) {
  .landing__logo-container {
    top: 1.5rem;
  }
  
  .landing__logo {
    width: 90px;
  }
  
  .landing__logo-glow {
    width: 140px;
    height: 140px;
  }
  
  .landing__logo-ring {
    width: 110px;
    height: 110px;
  }
  
  @keyframes ringExpand {
    0% { width: 80px; height: 80px; opacity: 0.8; }
    100% { width: 160px; height: 160px; opacity: 0; }
  }
  
  .landing__content {
    padding-top: 150px;
  }
}

@media (max-width: 480px) {
  .landing__logo {
    width: 70px;
  }
  
  .landing__content {
    padding-top: 130px;
  }
}
