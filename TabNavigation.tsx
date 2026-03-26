.radar-widget {
  position: relative;
  border-radius: 50%;
  background: radial-gradient(circle, var(--bg-secondary) 0%, var(--bg) 100%);
  border: 2px solid var(--line);
  overflow: hidden;
}

/* Background grid */
.radar-widget__grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(var(--line-dim) 1px, transparent 1px),
    linear-gradient(90deg, var(--line-dim) 1px, transparent 1px);
  background-size: 20px 20px;
  opacity: 0.5;
  border-radius: 50%;
}

/* Concentric rings */
.radar-widget__rings {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.radar-widget__ring {
  position: absolute;
  border: 1px solid var(--line);
  border-radius: 50%;
}

.radar-widget__ring--1 {
  width: 25%;
  height: 25%;
}

.radar-widget__ring--2 {
  width: 50%;
  height: 50%;
}

.radar-widget__ring--3 {
  width: 75%;
  height: 75%;
}

.radar-widget__ring--4 {
  width: 95%;
  height: 95%;
}

/* Crosshairs */
.radar-widget__crosshairs {
  position: absolute;
  inset: 0;
}

.radar-widget__crosshair {
  position: absolute;
  background: var(--line-dim);
}

.radar-widget__crosshair--h {
  top: 50%;
  left: 10%;
  right: 10%;
  height: 1px;
  transform: translateY(-50%);
}

.radar-widget__crosshair--v {
  left: 50%;
  top: 10%;
  bottom: 10%;
  width: 1px;
  transform: translateX(-50%);
}

.radar-widget__crosshair--d1 {
  width: 1px;
  height: 80%;
  left: 50%;
  top: 10%;
  transform: translateX(-50%) rotate(45deg);
  transform-origin: center;
}

.radar-widget__crosshair--d2 {
  width: 1px;
  height: 80%;
  left: 50%;
  top: 10%;
  transform: translateX(-50%) rotate(-45deg);
  transform-origin: center;
}

/* Sweep animation */
.radar-widget__sweep {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 50%;
  height: 2px;
  background: linear-gradient(90deg, var(--accent) 0%, transparent 100%);
  transform-origin: left center;
  animation: radarSweep 4s linear infinite;
  box-shadow: 0 0 20px var(--accent-glow);
}

.radar-widget__sweep::before {
  content: '';
  position: absolute;
  top: -50%;
  left: 0;
  width: 100%;
  height: 200%;
  background: linear-gradient(90deg, var(--accent-glow) 0%, transparent 60%);
  transform-origin: left center;
}

@keyframes radarSweep {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Center point */
.radar-widget__center {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 10px var(--accent-glow);
}

/* Blips */
.radar-widget__blips {
  position: absolute;
  inset: 10%;
}

.radar-widget__blip {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
}

.radar-widget__blip--friendly {
  background: var(--accent);
  box-shadow: 0 0 6px var(--accent-glow);
}

.radar-widget__blip--unknown {
  background: var(--warning);
  box-shadow: 0 0 6px var(--warning-glow);
}

.radar-widget__blip--hostile {
  background: var(--danger);
  box-shadow: 0 0 6px var(--danger-glow);
}

.radar-widget__blip--base {
  background: var(--mw-cyan);
  box-shadow: 0 0 6px rgba(74, 158, 201, 0.5);
  width: 12px;
  height: 12px;
}

.radar-widget__blip--patrol {
  background: var(--warning);
  box-shadow: 0 0 6px rgba(245, 158, 11, 0.5);
}

.radar-widget__blip-ping {
  position: absolute;
  inset: -4px;
  border: 1px solid currentColor;
  border-radius: 50%;
  animation: blipPing 2s ease-out infinite;
  opacity: 0;
}

@keyframes blipPing {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

/* Cardinal directions */
.radar-widget__directions {
  position: absolute;
  inset: 0;
}

.radar-widget__direction {
  position: absolute;
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 600;
  color: var(--muted);
  letter-spacing: 0.1em;
}

.radar-widget__direction--n {
  top: 4%;
  left: 50%;
  transform: translateX(-50%);
}

.radar-widget__direction--s {
  bottom: 4%;
  left: 50%;
  transform: translateX(-50%);
}

.radar-widget__direction--e {
  right: 4%;
  top: 50%;
  transform: translateY(-50%);
}

.radar-widget__direction--w {
  left: 4%;
  top: 50%;
  transform: translateY(-50%);
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .radar-widget__sweep {
    animation: none;
    opacity: 0.5;
  }
  
  .radar-widget__blip-ping {
    animation: none;
  }
}
