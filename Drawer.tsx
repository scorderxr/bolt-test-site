.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-display);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border-radius: var(--radius-sm);
  white-space: nowrap;
}

/* Sizes */
.badge--sm {
  font-size: 10px;
  padding: 2px 8px;
}

.badge--md {
  font-size: var(--text-xs);
  padding: 4px 10px;
}

.badge--lg {
  font-size: var(--text-sm);
  padding: 6px 14px;
}

/* Variants */
.badge--default {
  background: var(--panel-hover);
  color: var(--text);
  border: 1px solid var(--line);
}

.badge--success {
  background: var(--accent-dim);
  color: var(--accent);
  border: 1px solid var(--accent);
}

.badge--warning {
  background: var(--warning-glow);
  color: var(--warning);
  border: 1px solid var(--warning);
}

.badge--danger {
  background: var(--danger-glow);
  color: var(--danger);
  border: 1px solid var(--danger);
}

.badge--info {
  background: rgba(0, 168, 232, 0.15);
  color: var(--warzone-blue);
  border: 1px solid var(--warzone-blue);
}

.badge--muted {
  background: rgba(134, 162, 184, 0.15);
  color: var(--muted);
  border: 1px solid var(--muted);
}

/* Outline variant */
.badge--outline {
  background: transparent;
}

/* Pulse animation */
.badge--pulse {
  position: relative;
}

.badge__pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  animation: badgePulse 1.5s ease-in-out infinite;
}

@keyframes badgePulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.2);
  }
}

.badge__severity-icon {
  font-size: 0.8em;
  line-height: 1;
}

/* Light theme adjustments */
[data-theme="light"] .badge--default {
  background: var(--bg-secondary);
}

[data-theme="light"] .badge--success {
  background: rgba(0, 179, 119, 0.1);
}

[data-theme="light"] .badge--warning {
  background: rgba(230, 149, 0, 0.1);
}

[data-theme="light"] .badge--danger {
  background: rgba(230, 54, 54, 0.1);
}

[data-theme="light"] .badge--info {
  background: rgba(0, 168, 232, 0.1);
}
