.modal-overlay {
  position: fixed;
  inset: 0;
  background: var(--overlay);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
  padding: var(--space-lg);
  animation: modalOverlayIn 0.2s ease-out;
}

@keyframes modalOverlayIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal {
  position: relative;
  background: var(--panel);
  border: var(--border-panel);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  max-height: calc(100vh - 64px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: modalSlideIn 0.25s ease-out;
}

@keyframes modalSlideIn {
  from {
    transform: translateY(-20px) scale(0.95);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

/* Modal sizes */
.modal--sm {
  width: 100%;
  max-width: 400px;
}

.modal--md {
  width: 100%;
  max-width: 560px;
}

.modal--lg {
  width: 100%;
  max-width: 720px;
}

.modal--xl {
  width: 100%;
  max-width: 960px;
}

.modal--full {
  width: calc(100vw - 64px);
  height: calc(100vh - 64px);
  max-width: none;
}

/* Corner decorations */
.modal__corner {
  position: absolute;
  width: 16px;
  height: 16px;
  z-index: 2;
}

.modal__corner--tl {
  top: 0;
  left: 0;
  border-top: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.modal__corner--tr {
  top: 0;
  right: 0;
  border-top: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
}

.modal__corner--bl {
  bottom: 0;
  left: 0;
  border-bottom: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.modal__corner--br {
  bottom: 0;
  right: 0;
  border-bottom: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
}

/* Grid overlay */
.modal__grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(var(--line-dim) 1px, transparent 1px),
    linear-gradient(90deg, var(--line-dim) 1px, transparent 1px);
  background-size: 24px 24px;
  pointer-events: none;
  opacity: 0.3;
}

/* Header */
.modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-md) var(--space-lg);
  border-bottom: var(--border-dim);
  background: rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 1;
}

.modal__title {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin: 0;
}

.modal__title-icon {
  font-size: var(--text-sm);
  opacity: 0.7;
}

.modal__close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: var(--border-dim);
  border-radius: var(--radius-sm);
  color: var(--muted);
  font-size: var(--text-xl);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.modal__close:hover {
  background: var(--accent-dim);
  border-color: var(--accent);
  color: var(--accent);
}

/* Content */
.modal__content {
  padding: var(--space-lg);
  overflow-y: auto;
  position: relative;
  z-index: 1;
  flex: 1;
}

/* Responsive */
@media (max-width: 640px) {
  .modal-overlay {
    padding: var(--space-md);
  }
  
  .modal {
    max-height: calc(100vh - 32px);
  }
  
  .modal--full {
    width: calc(100vw - 32px);
    height: calc(100vh - 32px);
  }
  
  .modal__header {
    padding: var(--space-sm) var(--space-md);
  }
  
  .modal__content {
    padding: var(--space-md);
  }
  
  .modal__title {
    font-size: var(--text-base);
  }
}
