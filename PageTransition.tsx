.kpi-card {
  position: relative;
  background: var(--panel);
  border: var(--border-panel);
  border-radius: var(--radius-md);
  padding: var(--space-lg);
  overflow: hidden;
  transition: all var(--transition-normal);
}

.kpi-card:hover {
  border-color: var(--accent);
  box-shadow: var(--shadow-glow);
  transform: translateY(-2px);
}

/* Corner decorations */
.kpi-card__corner {
  position: absolute;
  width: 10px;
  height: 10px;
}

.kpi-card__corner--tl {
  top: 0;
  left: 0;
  border-top: 2px solid var(--accent);
  border-left: 2px solid var(--accent);
}

.kpi-card__corner--br {
  bottom: 0;
  right: 0;
  border-bottom: 2px solid var(--accent);
  border-right: 2px solid var(--accent);
}

/* Header */
.kpi-card__header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-sm);
}

.kpi-card__icon {
  width: 20px;
  height: 20px;
  color: var(--accent);
}

.kpi-card__icon svg {
  width: 100%;
  height: 100%;
}

.kpi-card__title {
  font-family: var(--font-display);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
}

/* Value */
.kpi-card__value {
  font-family: var(--font-mono);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--text);
  line-height: 1;
}

/* Trend */
.kpi-card__trend {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  margin-top: var(--space-sm);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}

.kpi-card__trend--up {
  color: var(--accent);
}

.kpi-card__trend--down {
  color: var(--danger);
}

.kpi-card__trend--neutral {
  color: var(--muted);
}

.kpi-card__trend-icon {
  font-size: var(--text-base);
}

/* Animated line */
.kpi-card__line {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--accent), transparent);
  transition: width 0.5s ease-out;
}

.kpi-card:hover .kpi-card__line {
  width: 100%;
}

/* Variants */
.kpi-card--success .kpi-card__corner--tl,
.kpi-card--success .kpi-card__corner--br {
  border-color: var(--accent);
}

.kpi-card--success:hover {
  border-color: var(--accent);
}

.kpi-card--warning .kpi-card__corner--tl,
.kpi-card--warning .kpi-card__corner--br {
  border-color: var(--warning);
}

.kpi-card--warning:hover {
  border-color: var(--warning);
  box-shadow: 0 0 20px var(--warning-glow);
}

.kpi-card--warning .kpi-card__icon {
  color: var(--warning);
}

.kpi-card--warning .kpi-card__line {
  background: linear-gradient(90deg, var(--warning), transparent);
}

.kpi-card--danger .kpi-card__corner--tl,
.kpi-card--danger .kpi-card__corner--br {
  border-color: var(--danger);
}

.kpi-card--danger:hover {
  border-color: var(--danger);
  box-shadow: 0 0 20px var(--danger-glow);
}

.kpi-card--danger .kpi-card__icon {
  color: var(--danger);
}

.kpi-card--danger .kpi-card__line {
  background: linear-gradient(90deg, var(--danger), transparent);
}
