.drawer-overlay {
  position: fixed;
  inset: 0;
  background: var(--overlay);
  backdrop-filter: blur(2px);
  z-index: var(--z-modal);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--transition-normal);
}

.drawer-overlay--open {
  opacity: 1;
  pointer-events: auto;
}

.drawer {
  position: fixed;
  top: 0;
  bottom: 0;
  background: var(--panel);
  border: var(--border-panel);
  z-index: calc(var(--z-modal) + 1);
  display: flex;
  flex-direction: column;
  transition: transform var(--transition-normal);
  overflow: hidden;
}

/* Position */
.drawer--right {
  right: 0;
  transform: translateX(100%);
  border-left: var(--border-panel);
  border-right: none;
}

.drawer--left {
  left: 0;
  transform: translateX(-100%);
  border-right: var(--border-panel);
  border-left: none;
}

.drawer--open.drawer--right {
  transform: translateX(0);
}

.drawer--open.drawer--left {
  transform: translateX(0);
}

/* Sizes */
.drawer--sm {
  width: 320px;
}

.drawer--md {
  width: 420px;
}

.drawer--lg {
  width: 560px;
}

/* Corner decorations */
.drawer__corner {
  position: absolute;
  width: 14px;
  height: 14px;
  z-index: 2;
}

.drawer__corner--tl {
  top: 0;
  left: 0;
  border-top: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.drawer__corner--tr {
  top: 0;
  right: 0;
  border-top: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
}

.drawer__corner--bl {
  bottom: 0;
  left: 0;
  border-bottom: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.drawer__corner--br {
  bottom: 0;
  right: 0;
  border-bottom: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
}

/* Grid overlay */
.drawer__grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(var(--line-dim) 1px, transparent 1px),
    linear-gradient(90deg, var(--line-dim) 1px, transparent 1px);
  background-size: 20px 20px;
  pointer-events: none;
  opacity: 0.3;
}

/* Header */
.drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-md) var(--space-lg);
  border-bottom: var(--border-dim);
  background: rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 1;
}

.drawer__title {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-display);
  font-size: var(--text-base);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin: 0;
}

.drawer__title-icon {
  font-size: var(--text-xs);
  opacity: 0.7;
}

.drawer__close {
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

.drawer__close:hover {
  background: var(--accent-dim);
  border-color: var(--accent);
  color: var(--accent);
}

/* Content */
.drawer__content {
  flex: 1;
  padding: var(--space-lg);
  overflow-y: auto;
  position: relative;
  z-index: 1;
}

/* Responsive */
@media (max-width: 640px) {
  .drawer--sm,
  .drawer--md,
  .drawer--lg {
    width: 100%;
    max-width: 100%;
  }
  
  .drawer__header {
    padding: var(--space-sm) var(--space-md);
  }
  
  .drawer__content {
    padding: var(--space-md);
  }
}
