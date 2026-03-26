/* ===========================================
   AIRCRAFT PAGE - MW STYLED
   =========================================== */

.aircraft {
  padding: var(--space-lg);
  min-height: calc(100vh - 104px);
}

/* Header */
.aircraft__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--line);
}

.aircraft__title {
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--text);
  letter-spacing: 0.1em;
  margin: 0;
  text-transform: uppercase;
}

.aircraft__subtitle {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  color: var(--muted);
  letter-spacing: 0.05em;
  margin: var(--space-xs) 0 0;
  text-transform: uppercase;
}

/* Status Summary */
.aircraft__status-summary {
  display: flex;
  gap: var(--space-md);
}

.aircraft__status-item {
  text-align: center;
  padding: var(--space-sm) var(--space-md);
  background: var(--bg-secondary);
  border-left: 3px solid var(--line);
}

.aircraft__status-item--operational {
  border-left-color: var(--success);
}

.aircraft__status-item--deployed {
  border-left-color: var(--accent);
}

.aircraft__status-item--maintenance {
  border-left-color: var(--warning);
}

.aircraft__status-item--standby {
  border-left-color: var(--muted);
}

.aircraft__status-count {
  display: block;
  font-family: var(--font-mono);
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--text);
}

.aircraft__status-label {
  font-family: var(--font-display);
  font-size: var(--text-xs);
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Filters */
.aircraft__filters {
  display: flex;
  gap: var(--space-xs);
  margin-bottom: var(--space-lg);
}

.aircraft__filter-btn {
  padding: var(--space-sm) var(--space-md);
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--muted);
  background: var(--bg-secondary);
  border: 1px solid var(--line);
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: all var(--transition-fast);
}

.aircraft__filter-btn:hover {
  color: var(--text);
  border-color: var(--accent);
}

.aircraft__filter-btn--active {
  color: var(--accent);
  background: var(--accent-dim);
  border-color: var(--accent);
}

/* Content Layout */
.aircraft__content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: var(--space-md);
}

/* Fleet Grid */
.aircraft__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-md);
}

/* Aircraft Card */
.aircraft__card {
  background: var(--panel);
  border: 1px solid var(--line);
  cursor: pointer;
  transition: all var(--transition-fast);
  overflow: hidden;
}

.aircraft__card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.aircraft__card--selected {
  border-color: var(--accent);
  box-shadow: 0 0 20px var(--accent-glow);
}

.aircraft__card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-sm) var(--space-md);
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--line-dim);
}

.aircraft__card-status {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-display);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.aircraft__card-status svg {
  width: 14px;
  height: 14px;
}

.aircraft__card-status--operational {
  color: var(--success);
}

.aircraft__card-status--deployed {
  color: var(--accent);
}

.aircraft__card-status--maintenance {
  color: var(--warning);
}

.aircraft__card-status--standby {
  color: var(--muted);
}

.aircraft__card-tail {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--accent);
}

.aircraft__card-body {
  padding: var(--space-md);
}

.aircraft__card-type {
  font-family: var(--font-display);
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--text);
  margin: 0 0 var(--space-xs);
  letter-spacing: 0.02em;
}

.aircraft__card-nickname {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-style: italic;
  color: var(--muted);
  margin: 0 0 var(--space-md);
}

/* Fuel Bar */
.aircraft__card-fuel {
  margin-bottom: var(--space-md);
}

.aircraft__card-fuel-bar {
  height: 6px;
  background: var(--bg-secondary);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: var(--space-xs);
}

.aircraft__card-fuel-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--warning) 0%, var(--success) 100%);
  border-radius: 3px;
  transition: width var(--transition-normal);
}

.aircraft__card-fuel-text {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--muted);
}

/* Card Info */
.aircraft__card-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-sm);
}

.aircraft__card-info-item {
  display: flex;
  flex-direction: column;
}

.aircraft__card-info-label {
  font-family: var(--font-display);
  font-size: 10px;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.aircraft__card-info-value {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

/* Detail Panel */
.aircraft__detail {
  position: sticky;
  top: 120px;
  align-self: start;
}

.aircraft__detail-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.aircraft__detail-section-title {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin: 0 0 var(--space-md);
  padding-bottom: var(--space-sm);
  border-bottom: 1px solid var(--line-dim);
}

.aircraft__detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-sm);
}

.aircraft__detail-item {
  padding: var(--space-sm);
  background: var(--bg-secondary);
}

.aircraft__detail-label {
  display: block;
  font-family: var(--font-display);
  font-size: 10px;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--space-xs);
}

.aircraft__detail-value {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--text);
}

.aircraft__detail-status {
  display: inline-block;
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 2px;
}

.aircraft__detail-status--operational {
  background: rgba(74, 222, 128, 0.2);
  color: var(--success);
}

.aircraft__detail-status--deployed {
  background: rgba(74, 158, 201, 0.2);
  color: var(--accent);
}

.aircraft__detail-status--maintenance {
  background: rgba(245, 158, 11, 0.2);
  color: var(--warning);
}

.aircraft__detail-status--standby {
  background: rgba(138, 158, 176, 0.2);
  color: var(--muted);
}

/* Responsive */
@media (max-width: 1200px) {
  .aircraft__content {
    grid-template-columns: 1fr;
  }

  .aircraft__detail {
    position: relative;
    top: 0;
  }
}

@media (max-width: 768px) {
  .aircraft__header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-md);
  }

  .aircraft__status-summary {
    width: 100%;
    justify-content: space-between;
  }

  .aircraft__filters {
    flex-wrap: wrap;
  }

  .aircraft__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .aircraft {
    padding: var(--space-md);
  }

  .aircraft__title {
    font-size: var(--text-2xl);
  }

  .aircraft__status-item {
    padding: var(--space-xs) var(--space-sm);
  }

  .aircraft__status-count {
    font-size: var(--text-lg);
  }
}
