.toast-container {
  position: fixed;
  top: 80px;
  right: var(--space-lg);
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  min-width: 320px;
  max-width: 450px;
  padding: var(--space-md);
  background: var(--panel);
  border: var(--border-panel);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  pointer-events: auto;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  animation: toastSlideIn 0.3s ease-out;
}

@keyframes toastSlideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.toast__icon {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: var(--text-sm);
  font-weight: 700;
  flex-shrink: 0;
}

.toast__content {
  flex: 1;
  min-width: 0;
}

.toast__title {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--space-xs);
}

.toast__message {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: 1.4;
}

.toast__close {
  background: none;
  border: none;
  color: var(--muted);
  font-size: var(--text-xl);
  cursor: pointer;
  padding: 0;
  line-height: 1;
  transition: color var(--transition-fast);
}

.toast__close:hover {
  color: var(--text);
}

.toast__progress {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: currentColor;
  animation: toastProgress 4s linear forwards;
}

@keyframes toastProgress {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}

/* Toast variants */
.toast--success {
  border-left: 3px solid var(--accent);
}

.toast--success .toast__icon {
  background: var(--accent-dim);
  color: var(--accent);
}

.toast--success .toast__title {
  color: var(--accent);
}

.toast--success .toast__progress {
  color: var(--accent);
}

.toast--warning {
  border-left: 3px solid var(--warning);
}

.toast--warning .toast__icon {
  background: var(--warning-glow);
  color: var(--warning);
}

.toast--warning .toast__title {
  color: var(--warning);
}

.toast--warning .toast__progress {
  color: var(--warning);
}

.toast--error {
  border-left: 3px solid var(--danger);
}

.toast--error .toast__icon {
  background: var(--danger-glow);
  color: var(--danger);
}

.toast--error .toast__title {
  color: var(--danger);
}

.toast--error .toast__progress {
  color: var(--danger);
}

.toast--info {
  border-left: 3px solid var(--warzone-blue);
}

.toast--info .toast__icon {
  background: rgba(0, 168, 232, 0.2);
  color: var(--warzone-blue);
}

.toast--info .toast__title {
  color: var(--warzone-blue);
}

.toast--info .toast__progress {
  color: var(--warzone-blue);
}

/* Responsive */
@media (max-width: 480px) {
  .toast-container {
    left: var(--space-md);
    right: var(--space-md);
    top: auto;
    bottom: var(--space-lg);
  }
  
  .toast {
    min-width: auto;
    width: 100%;
  }
}
