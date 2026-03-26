/* ===========================================
   MANUAL PAGE - MW STYLED
   =========================================== */

.manual {
  padding: var(--space-lg);
  min-height: calc(100vh - 104px);
}

/* Header */
.manual__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--line);
}

.manual__title {
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--text);
  letter-spacing: 0.1em;
  margin: 0;
  text-transform: uppercase;
}

.manual__subtitle {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  color: var(--muted);
  letter-spacing: 0.05em;
  margin: var(--space-xs) 0 0;
  text-transform: uppercase;
}

/* Search */
.manual__search {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: var(--bg-secondary);
  border: 1px solid var(--line);
  min-width: 300px;
}

.manual__search svg {
  width: 18px;
  height: 18px;
  color: var(--muted);
  flex-shrink: 0;
}

.manual__search-input {
  flex: 1;
  background: transparent;
  border: none;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--text);
  outline: none;
}

.manual__search-input::placeholder {
  color: var(--muted);
}

/* Content Layout */
.manual__content {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: var(--space-md);
}

/* Sidebar */
.manual__chapters {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.manual__chapter-group {
  display: flex;
  flex-direction: column;
}

.manual__chapter-btn {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md);
  background: var(--bg-secondary);
  border: none;
  border-left: 3px solid var(--line);
  cursor: pointer;
  text-align: left;
  transition: all var(--transition-fast);
  width: 100%;
}

.manual__chapter-btn:hover {
  background: var(--panel-hover);
}

.manual__chapter-btn--active {
  background: var(--accent-dim);
  border-left-color: var(--accent);
}

.manual__chapter-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.manual__chapter-icon svg {
  width: 18px;
  height: 18px;
  color: var(--muted);
}

.manual__chapter-btn--active .manual__chapter-icon svg {
  color: var(--accent);
}

.manual__chapter-number {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--accent);
  font-weight: 600;
}

.manual__chapter-title {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  color: var(--text);
  font-weight: 600;
  letter-spacing: 0.02em;
}

/* Sections */
.manual__sections {
  display: flex;
  flex-direction: column;
  padding-left: var(--space-lg);
  margin-top: var(--space-xs);
}

.manual__section-btn {
  padding: var(--space-sm) var(--space-md);
  background: transparent;
  border: none;
  border-left: 2px solid var(--line-dim);
  cursor: pointer;
  text-align: left;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--muted);
  transition: all var(--transition-fast);
}

.manual__section-btn:hover {
  color: var(--text);
  border-left-color: var(--line);
}

.manual__section-btn--active {
  color: var(--accent);
  border-left-color: var(--accent);
}

/* Main Content */
.manual__main {
  min-width: 0;
}

.manual__article {
  padding: var(--space-md);
}

.manual__breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--line-dim);
}

.manual__breadcrumb span {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  color: var(--muted);
  letter-spacing: 0.02em;
}

.manual__breadcrumb-separator {
  color: var(--line);
}

.manual__breadcrumb span:last-child {
  color: var(--accent);
}

/* Text Formatting */
.manual__text {
  line-height: 1.7;
}

.manual__h1 {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--text);
  letter-spacing: 0.05em;
  margin: 0 0 var(--space-lg);
  padding-bottom: var(--space-sm);
  border-bottom: 2px solid var(--accent);
}

.manual__h2 {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text);
  letter-spacing: 0.03em;
  margin: var(--space-lg) 0 var(--space-md);
}

.manual__h3 {
  font-family: var(--font-display);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--accent);
  letter-spacing: 0.02em;
  margin: var(--space-md) 0 var(--space-sm);
}

.manual__paragraph {
  font-family: var(--font-body);
  font-size: var(--text-base);
  color: var(--text-secondary);
  margin: 0 0 var(--space-sm);
}

.manual__list-item {
  font-family: var(--font-body);
  font-size: var(--text-base);
  color: var(--text-secondary);
  margin: 0 0 var(--space-xs);
  padding-left: var(--space-md);
  position: relative;
  list-style: none;
}

.manual__list-item::before {
  content: '›';
  position: absolute;
  left: 0;
  color: var(--accent);
}

.manual__list-item--numbered::before {
  content: none;
}

.manual__list-item--numbered {
  padding-left: var(--space-lg);
}

.manual__spacer {
  height: var(--space-md);
}

/* Responsive */
@media (max-width: 1000px) {
  .manual__content {
    grid-template-columns: 1fr;
  }

  .manual__sidebar {
    order: 2;
  }

  .manual__main {
    order: 1;
  }
}

@media (max-width: 768px) {
  .manual__header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-md);
  }

  .manual__search {
    width: 100%;
    min-width: unset;
  }
}

@media (max-width: 600px) {
  .manual {
    padding: var(--space-md);
  }

  .manual__title {
    font-size: var(--text-2xl);
  }
}
