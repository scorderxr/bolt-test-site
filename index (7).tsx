/* ===========================================
   MW STYLED DASHBOARD - FIXED LAYOUT
   =========================================== */

.dashboard {
  padding: var(--space-lg);
  min-height: calc(100vh - 104px);
}

/* Header */
.dashboard__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--line);
}

.dashboard__title {
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--text);
  letter-spacing: 0.1em;
  margin: 0;
  text-transform: uppercase;
}

.dashboard__subtitle {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  color: var(--muted);
  letter-spacing: 0.05em;
  margin: var(--space-xs) 0 0;
  text-transform: uppercase;
}

.dashboard__header-status {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--space-xs);
}

.dashboard__header-time {
  font-family: var(--font-mono);
  font-size: var(--text-2xl);
  color: var(--accent);
  font-weight: 500;
  text-shadow: 0 0 20px var(--accent-glow);
}

.dashboard__header-date {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  color: var(--muted);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* KPI Cards Row */
.dashboard__kpis {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

/* Main Grid - Clean 3-column layout */
.dashboard__grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: auto auto;
  gap: var(--space-md);
}

/* Row 1: Radar | Mission Activity | Alerts */
.dashboard__radar {
  grid-column: 1;
  grid-row: 1;
}

.dashboard__chart-area {
  grid-column: 2;
  grid-row: 1;
}

.dashboard__alerts {
  grid-column: 3;
  grid-row: 1;
}

/* Row 2: Alert Distribution | Fleet Readiness | Tactical Map */
.dashboard__chart-bar {
  grid-column: 1;
  grid-row: 2;
}

.dashboard__chart-pie {
  grid-column: 2;
  grid-row: 2;
}

.dashboard__minimap {
  grid-column: 3;
  grid-row: 2;
}

/* Chart Container */
.dashboard__chart-container {
  height: 280px;
  width: 100%;
}

.dashboard__chart-container--pie {
  height: 280px;
}

/* Chart Tooltip */
.chart-tooltip {
  background: var(--panel);
  border: 1px solid var(--line);
  padding: var(--space-sm);
  backdrop-filter: blur(10px);
  border-radius: var(--radius-sm);
}

.chart-tooltip__label {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  color: var(--text);
  margin-bottom: var(--space-xs);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.chart-tooltip__value {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  margin: var(--space-xs) 0;
}

/* Alerts Panel */
.dashboard__alert-count {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--warning);
}

.dashboard__alerts-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  max-height: 320px;
  overflow-y: auto;
}

.dashboard__alert-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  padding: var(--space-sm);
  background: var(--bg-secondary);
  border-left: 3px solid var(--line);
  transition: all var(--transition-fast);
}

.dashboard__alert-item:hover {
  background: var(--panel-hover);
}

.dashboard__alert-item--critical {
  border-left-color: var(--danger);
}

.dashboard__alert-item--high {
  border-left-color: var(--warning);
}

.dashboard__alert-item--medium {
  border-left-color: var(--accent);
}

.dashboard__alert-item--low {
  border-left-color: var(--muted);
}

.dashboard__alert-icon {
  flex-shrink: 0;
  color: var(--muted);
}

.dashboard__alert-content {
  flex: 1;
  min-width: 0;
}

.dashboard__alert-title {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-display);
  font-size: var(--text-sm);
  color: var(--text);
  letter-spacing: 0.03em;
  margin-bottom: var(--space-xs);
}

.dashboard__alert-message {
  font-size: var(--text-xs);
  color: var(--muted);
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dashboard__alert-time {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--muted);
  flex-shrink: 0;
}

/* Mini Map / Tactical Map */
.dashboard__map {
  position: relative;
  height: 280px;
  background: var(--bg-secondary);
  border: 1px solid var(--line);
  overflow: hidden;
}

.dashboard__map-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(74, 158, 201, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(74, 158, 201, 0.1) 1px, transparent 1px);
  background-size: 20px 20px;
}

.dashboard__map-crosshair {
  position: absolute;
  inset: 0;
}

.dashboard__map-crosshair::before,
.dashboard__map-crosshair::after {
  content: '';
  position: absolute;
  background: rgba(74, 158, 201, 0.3);
}

.dashboard__map-crosshair::before {
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
}

.dashboard__map-crosshair::after {
  left: 50%;
  top: 0;
  bottom: 0;
  width: 1px;
}

.dashboard__map-blip {
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
}

.dashboard__map-blip--friendly {
  background: var(--success);
  box-shadow: 0 0 10px var(--success-glow);
}

.dashboard__map-blip--hostile {
  background: var(--danger);
  box-shadow: 0 0 10px var(--danger-glow);
}

.dashboard__map-blip--unknown {
  background: var(--warning);
  box-shadow: 0 0 10px var(--warning-glow);
}

.dashboard__map-blip--base {
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent-glow);
  width: 16px;
  height: 16px;
}

.dashboard__map-blip-ping {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid currentColor;
  animation: ping 2s ease-out infinite;
  opacity: 0;
}

.dashboard__map-blip--friendly .dashboard__map-blip-ping {
  border-color: var(--success);
}

.dashboard__map-blip--hostile .dashboard__map-blip-ping {
  border-color: var(--danger);
}

@keyframes ping {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

/* Recharts overrides */
.recharts-cartesian-grid-horizontal line,
.recharts-cartesian-grid-vertical line {
  stroke: rgba(74, 158, 201, 0.08);
}

.recharts-legend-item-text {
  color: var(--text-secondary) !important;
}

/* ============================
   RESPONSIVE BREAKPOINTS
   ============================ */

/* Large screens - 2 column layout */
@media (max-width: 1400px) {
  .dashboard__grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto auto;
  }
  
  /* Row 1: Radar | Mission Activity */
  .dashboard__radar {
    grid-column: 1;
    grid-row: 1;
  }
  
  .dashboard__chart-area {
    grid-column: 2;
    grid-row: 1;
  }
  
  /* Row 2: Alerts | Alert Distribution */
  .dashboard__alerts {
    grid-column: 1;
    grid-row: 2;
  }
  
  .dashboard__chart-bar {
    grid-column: 2;
    grid-row: 2;
  }
  
  /* Row 3: Fleet Readiness | Tactical Map */
  .dashboard__chart-pie {
    grid-column: 1;
    grid-row: 3;
  }
  
  .dashboard__minimap {
    grid-column: 2;
    grid-row: 3;
  }
}

/* Medium screens - 2 column KPIs */
@media (max-width: 1200px) {
  .dashboard__kpis {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Tablet - single column */
@media (max-width: 900px) {
  .dashboard__grid {
    grid-template-columns: 1fr;
  }
  
  .dashboard__radar,
  .dashboard__chart-area,
  .dashboard__alerts,
  .dashboard__chart-bar,
  .dashboard__chart-pie,
  .dashboard__minimap {
    grid-column: 1;
    grid-row: auto;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .dashboard {
    padding: var(--space-md);
  }

  .dashboard__header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-sm);
  }

  .dashboard__header-status {
    align-items: flex-start;
  }

  .dashboard__title {
    font-size: var(--text-2xl);
  }

  .dashboard__kpis {
    grid-template-columns: 1fr;
  }

  .dashboard__chart-container,
  .dashboard__chart-container--pie,
  .dashboard__map {
    height: 220px;
  }
}
