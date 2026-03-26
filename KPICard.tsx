.hud-panel {
  position: relative;
  background: var(--panel);
  border: var(--border-panel);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: all var(--transition-normal);
}

.hud-panel:hover {
  border-color: var(--accent);
  box-shadow: var(--shadow-glow), var(--shadow-md);
}

/* Corner decorations - Warzone style */
.hud-panel__corner {
  position: absolute;
  width: 12px;
  height: 12px;
  z-index: 2;
}

.hud-panel__corner--tl {
  top: 0;
  left: 0;
  border-top: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.hud-panel__corner--tr {
  top: 0;
  right: 0;
  border-top: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
}

.hud-panel__corner--bl {
  bottom: 0;
  left: 0;
  border-bottom: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.hud-panel__corner--br {
  bottom: 0;
  right: 0;
  border-bottom: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
}

/* Grid pattern overlay */
.hud-panel__grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(var(--line-dim) 1px, transparent 1px),
    linear-gradient(90deg, var(--line-dim) 1px, transparent 1px);
  background-size: 20px 20px;
  pointer-events: none;
  opacity: 0.5;
}

/* Scan line animation */
.hud-panel__scanline {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  opacity: 0;
  pointer-events: none;
  animation: scanline 4s ease-in-out infinite;
}

@keyframes scanline {
  0%, 100% {
    top: 0;
    opacity: 0;
  }
  10% {
    opacity: 0.6;
  }
  90% {
    opacity: 0.6;
  }
  100% {
    top: 100%;
    opacity: 0;
  }
}

/* Header */
.hud-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) var(--space-md);
  border-bottom: var(--border-dim);
  background: rgba(0, 0, 0, 0.2);
}

.hud-panel__title {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent);
}

.hud-panel__title-decorator {
  font-size: var(--text-xs);
  opacity: 0.7;
}

.hud-panel__title-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, var(--accent), transparent);
  margin-left: var(--space-md);
  min-width: 40px;
}

.hud-panel__header-action {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

/* Content */
.hud-panel__content {
  padding: var(--space-md);
  position: relative;
  z-index: 1;
}

.hud-panel__content--no-padding {
  padding: 0;
}

/* Variants */
.hud-panel--alert {
  border-color: var(--danger);
}

.hud-panel--alert .hud-panel__corner--tl,
.hud-panel--alert .hud-panel__corner--tr,
.hud-panel--alert .hud-panel__corner--bl,
.hud-panel--alert .hud-panel__corner--br {
  border-color: var(--danger);
}

.hud-panel--alert .hud-panel__title {
  color: var(--danger);
}

.hud-panel--alert:hover {
  box-shadow: 0 0 30px var(--danger-glow), var(--shadow-md);
}

.hud-panel--highlight {
  border-color: var(--warning);
}

.hud-panel--highlight .hud-panel__corner--tl,
.hud-panel--highlight .hud-panel__corner--tr,
.hud-panel--highlight .hud-panel__corner--bl,
.hud-panel--highlight .hud-panel__corner--br {
  border-color: var(--warning);
}

.hud-panel--highlight .hud-panel__title {
  color: var(--warning);
}

.hud-panel--glass {
  background: var(--glass);
  backdrop-filter: blur(10px);
}

/* Responsive */
@media (max-width: 768px) {
  .hud-panel__content {
    padding: var(--space-sm);
  }
  
  .hud-panel__title {
    font-size: var(--text-xs);
  }
}
