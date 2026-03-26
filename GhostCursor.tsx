.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  font-family: var(--font-display);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
  overflow: hidden;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Sizes */
.btn--sm {
  font-size: var(--text-xs);
  padding: var(--space-xs) var(--space-md);
  min-height: 32px;
}

.btn--md {
  font-size: var(--text-sm);
  padding: var(--space-sm) var(--space-lg);
  min-height: 40px;
}

.btn--lg {
  font-size: var(--text-base);
  padding: var(--space-md) var(--space-xl);
  min-height: 48px;
}

.btn--full {
  width: 100%;
}

/* Variants */
.btn--primary {
  background: var(--accent);
  color: var(--bg);
}

.btn--primary:hover:not(:disabled) {
  background: #5eb8e4;
  box-shadow: var(--shadow-glow);
}

.btn--secondary {
  background: var(--panel);
  color: var(--text);
  border: var(--border-panel);
}

.btn--secondary:hover:not(:disabled) {
  background: var(--panel-hover);
  border-color: var(--accent);
  color: var(--accent);
}

.btn--danger {
  background: var(--danger);
  color: white;
}

.btn--danger:hover:not(:disabled) {
  background: #ff6666;
  box-shadow: 0 0 20px var(--danger-glow);
}

.btn--ghost {
  background: transparent;
  color: var(--text);
}

.btn--ghost:hover:not(:disabled) {
  background: var(--accent-dim);
  color: var(--accent);
}

.btn--outline {
  background: transparent;
  color: var(--accent);
  border: 2px solid var(--accent);
}

.btn--outline:hover:not(:disabled) {
  background: var(--accent-dim);
  box-shadow: var(--shadow-glow);
}

/* Icon */
.btn__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
}

.btn__icon svg {
  width: 100%;
  height: 100%;
}

/* Text */
.btn__text {
  position: relative;
  z-index: 1;
}

/* Glow effect */
.btn__glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, currentColor 0%, transparent 70%);
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.btn:hover:not(:disabled) .btn__glow {
  opacity: 0.1;
}

/* Loading state */
.btn--loading {
  pointer-events: none;
}

.btn__spinner {
  width: 18px;
  height: 18px;
  animation: btnSpin 1s linear infinite;
}

.btn__spinner svg {
  width: 100%;
  height: 100%;
}

@keyframes btnSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Corner cuts - Warzone style */
.btn--primary::before,
.btn--outline::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 8px;
  height: 8px;
  background: var(--bg);
  clip-path: polygon(100% 0, 0 0, 100% 100%);
}

.btn--primary::after,
.btn--outline::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 8px;
  height: 8px;
  background: var(--bg);
  clip-path: polygon(0 100%, 0 0, 100% 100%);
}

/* Light theme */
[data-theme="light"] .btn--primary::before,
[data-theme="light"] .btn--primary::after {
  background: var(--bg);
}
