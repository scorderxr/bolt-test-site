/* ===========================================
   MW STYLED TAB NAVIGATION
   =========================================== */

.tab-navigation {
  position: fixed;
  top: 48px;
  left: 0;
  right: 0;
  height: 56px;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--line);
  display: flex;
  align-items: center;
  z-index: 90;
  transition: filter 0.3s;
}

/* Disable clicks during transition */
.tab-navigation__item--transitioning {
  pointer-events: none;
}

.tab-navigation__container {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 var(--space-md);
  gap: var(--space-xs);
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.tab-navigation__container::-webkit-scrollbar {
  display: none;
}

.tab-navigation__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  height: 100%;
  padding: 0 var(--space-lg);
  font-family: var(--font-display);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--muted);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.tab-navigation__item:hover {
  color: var(--text);
  background: rgba(74, 158, 201, 0.05);
}

.tab-navigation__item--active {
  color: var(--accent);
  background: rgba(74, 158, 201, 0.1);
}

.tab-navigation__icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  opacity: 0.7;
}

.tab-navigation__icon svg {
  width: 100%;
  height: 100%;
}

.tab-navigation__item--active .tab-navigation__icon {
  opacity: 1;
}

.tab-navigation__label {
  white-space: nowrap;
}

/* Indicator line under active tab */
.tab-navigation__indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--accent);
  opacity: 0;
  transform: scaleX(0);
  transition: all var(--transition-fast);
}

.tab-navigation__item--active .tab-navigation__indicator {
  opacity: 1;
  transform: scaleX(1);
  box-shadow: 0 0 10px var(--accent-glow);
}

/* Track line */
.tab-navigation__track {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--line-dim);
}

/* Corner decorations */
.tab-navigation::before,
.tab-navigation::after {
  content: '';
  position: absolute;
  width: 8px;
  height: 8px;
  z-index: 2;
}

.tab-navigation::before {
  bottom: 0;
  left: 0;
  border-bottom: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.tab-navigation::after {
  bottom: 0;
  right: 0;
  border-bottom: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
}

/* Focus states */
.tab-navigation__item:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px var(--accent);
}

/* Responsive */
@media (max-width: 1200px) {
  .tab-navigation__item {
    padding: 0 var(--space-md);
  }
}

@media (max-width: 900px) {
  .tab-navigation__label {
    display: none;
  }
  
  .tab-navigation__item {
    padding: 0 var(--space-md);
  }
  
  .tab-navigation__icon {
    width: 20px;
    height: 20px;
  }
}

@media (max-width: 600px) {
  .tab-navigation {
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
  }
  
  .tab-navigation__container {
    min-width: max-content;
  }
  
  .tab-navigation__item {
    padding: 0 var(--space-sm);
  }
}
