.status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  padding: 0 var(--space-lg);
  background: var(--panel);
  border-bottom: var(--border-panel);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-sticky);
}

.status-bar__left,
.status-bar__right {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.status-bar__center {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

/* Logo */
.status-bar__logo {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.status-bar__logo-icon {
  color: var(--accent);
  font-size: var(--text-lg);
}

.status-bar__logo-text {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--text);
}

/* Divider */
.status-bar__divider {
  width: 1px;
  height: 24px;
  background: var(--line);
}

/* Connection status */
.status-bar__connection {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.status-bar__connection-icon {
  font-size: var(--text-xs);
  transition: color var(--transition-fast);
}

.status-bar__connection-icon--online {
  color: var(--accent);
}

.status-bar__connection-icon--degraded {
  color: var(--warning);
  animation: connectionPulse 1s ease-in-out infinite;
}

.status-bar__connection-icon--offline {
  color: var(--danger);
}

@keyframes connectionPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.status-bar__connection-text {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.05em;
  color: var(--muted);
}

/* Time display */
.status-bar__time {
  display: flex;
  align-items: baseline;
  gap: var(--space-xs);
}

.status-bar__time-value {
  font-family: var(--font-mono);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--accent);
  letter-spacing: 0.05em;
}

.status-bar__time-label {
  font-family: var(--font-display);
  font-size: 9px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--muted);
  letter-spacing: 0.1em;
}

.status-bar__date {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--muted);
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

/* Indicators */
.status-bar__indicators {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.status-bar__indicator {
  width: 20px;
  height: 20px;
  color: var(--muted);
  opacity: 0.5;
  transition: all var(--transition-fast);
}

.status-bar__indicator svg {
  width: 100%;
  height: 100%;
}

.status-bar__indicator--active {
  color: var(--accent);
  opacity: 1;
}

/* Theme toggle */
.status-bar__theme-toggle {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: var(--border-dim);
  border-radius: var(--radius-sm);
  color: var(--muted);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.status-bar__theme-toggle svg {
  width: 18px;
  height: 18px;
}

.status-bar__theme-toggle:hover {
  background: var(--accent-dim);
  border-color: var(--accent);
  color: var(--accent);
}

/* Notifications */
.status-bar__notifications {
  position: relative;
}

.status-bar__notification-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: var(--border-dim);
  border-radius: var(--radius-sm);
  color: var(--muted);
  cursor: pointer;
  transition: all var(--transition-fast);
  position: relative;
}

.status-bar__notification-btn svg {
  width: 18px;
  height: 18px;
}

.status-bar__notification-btn:hover,
.status-bar__notification-btn--active {
  background: var(--accent-dim);
  border-color: var(--accent);
  color: var(--accent);
}

.status-bar__notification-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--danger);
  color: white;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  border-radius: 9px;
  padding: 0 4px;
  box-shadow: 0 0 8px rgba(239, 68, 68, 0.5);
  animation: badgePulse 2s ease-in-out infinite;
}

@keyframes badgePulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

/* User Avatar */
.status-bar__user {
  position: relative;
}

.status-bar__avatar {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--accent-dim);
  border: 2px solid var(--accent);
  border-radius: 50%;
  cursor: pointer;
  transition: all var(--transition-fast);
  position: relative;
}

.status-bar__avatar:hover,
.status-bar__avatar--active {
  box-shadow: 0 0 15px var(--accent-glow);
  transform: scale(1.05);
}

.status-bar__avatar-initials {
  font-family: var(--font-display);
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 0.05em;
}

.status-bar__avatar-status {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 10px;
  height: 10px;
  background: var(--success);
  border: 2px solid var(--panel);
  border-radius: 50%;
  box-shadow: 0 0 6px var(--success-glow);
}

/* Dropdowns */
.status-bar__dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: var(--panel);
  border: 1px solid var(--line);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
  z-index: var(--z-dropdown);
  animation: dropdownSlide 0.2s ease-out;
  min-width: 280px;
}

@keyframes dropdownSlide {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.status-bar__dropdown::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--accent), transparent);
}

.status-bar__dropdown-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md);
  border-bottom: 1px solid var(--line-dim);
  font-family: var(--font-display);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--muted);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.status-bar__dropdown-count {
  color: var(--accent);
  font-family: var(--font-mono);
}

.status-bar__dropdown-list {
  max-height: 320px;
  overflow-y: auto;
}

.status-bar__dropdown-footer {
  padding: var(--space-sm);
  border-top: 1px solid var(--line-dim);
}

.status-bar__dropdown-action {
  width: 100%;
  padding: var(--space-sm) var(--space-md);
  background: transparent;
  border: 1px solid var(--line);
  color: var(--muted);
  font-family: var(--font-display);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.status-bar__dropdown-action:hover {
  background: var(--accent-dim);
  border-color: var(--accent);
  color: var(--accent);
}

/* Notification Items */
.status-bar__notification-item {
  display: flex;
  gap: var(--space-sm);
  padding: var(--space-md);
  border-bottom: 1px solid var(--line-dim);
  transition: background var(--transition-fast);
  cursor: pointer;
}

.status-bar__notification-item:hover {
  background: var(--bg-secondary);
}

.status-bar__notification-item:last-child {
  border-bottom: none;
}

.status-bar__notification-item--unread {
  background: rgba(74, 158, 201, 0.05);
  border-left: 3px solid var(--accent);
}

.status-bar__notification-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  flex-shrink: 0;
}

.status-bar__notification-icon svg {
  width: 16px;
  height: 16px;
}

.status-bar__notification-icon--alert {
  background: rgba(239, 68, 68, 0.15);
  color: var(--danger);
}

.status-bar__notification-icon--success {
  background: rgba(46, 204, 113, 0.15);
  color: var(--success);
}

.status-bar__notification-icon--warning {
  background: rgba(241, 196, 15, 0.15);
  color: var(--warning);
}

.status-bar__notification-icon--info {
  background: rgba(74, 158, 201, 0.15);
  color: var(--accent);
}

.status-bar__notification-content {
  flex: 1;
  min-width: 0;
}

.status-bar__notification-message {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--text);
  margin: 0 0 4px;
  line-height: 1.4;
}

.status-bar__notification-time {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--muted);
}

/* User Dropdown */
.status-bar__dropdown--user {
  min-width: 220px;
}

.status-bar__user-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.status-bar__user-name {
  font-family: var(--font-display);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--text);
  text-transform: none;
  letter-spacing: 0;
}

.status-bar__user-role {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--accent);
}

.status-bar__menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md);
  background: transparent;
  border: none;
  color: var(--text-secondary);
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.status-bar__menu-item svg {
  width: 16px;
  height: 16px;
  color: var(--muted);
  transition: color var(--transition-fast);
}

.status-bar__menu-item:hover {
  background: var(--bg-secondary);
  color: var(--text);
}

.status-bar__menu-item:hover svg {
  color: var(--accent);
}

.status-bar__menu-item--danger {
  color: var(--danger);
}

.status-bar__menu-item--danger svg {
  color: var(--danger);
}

.status-bar__menu-item--danger:hover {
  background: rgba(239, 68, 68, 0.1);
  color: var(--danger);
}

.status-bar__menu-item--danger:hover svg {
  color: var(--danger);
}

.status-bar__menu-divider {
  height: 1px;
  background: var(--line-dim);
  margin: var(--space-xs) 0;
}

/* Responsive */
@media (max-width: 768px) {
  .status-bar {
    padding: 0 var(--space-md);
  }
  
  .status-bar__logo-text {
    display: none;
  }
  
  .status-bar__connection-text {
    display: none;
  }
  
  .status-bar__date {
    display: none;
  }
  
  .status-bar__indicators {
    display: none;
  }
}

@media (max-width: 480px) {
  .status-bar__left .status-bar__divider {
    display: none;
  }
}
