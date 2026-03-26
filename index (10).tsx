/* ===========================================
   GALLERY PAGE - MW STYLED
   =========================================== */

.gallery {
  padding: var(--space-lg);
  min-height: calc(100vh - 104px);
}

/* Header */
.gallery__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--line);
}

.gallery__title {
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--text);
  letter-spacing: 0.1em;
  margin: 0;
  text-transform: uppercase;
}

.gallery__subtitle {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  color: var(--muted);
  letter-spacing: 0.05em;
  margin: var(--space-xs) 0 0;
  text-transform: uppercase;
}

.gallery__stats {
  display: flex;
  gap: var(--space-lg);
}

.gallery__stat {
  text-align: center;
}

.gallery__stat-value {
  display: block;
  font-family: var(--font-mono);
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--accent);
}

.gallery__stat-label {
  font-family: var(--font-display);
  font-size: var(--text-xs);
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Filters */
.gallery__filters {
  display: flex;
  gap: var(--space-xs);
  margin-bottom: var(--space-lg);
  flex-wrap: wrap;
}

.gallery__filter-btn {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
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

.gallery__filter-btn:hover {
  color: var(--text);
  border-color: var(--accent);
}

.gallery__filter-btn--active {
  color: var(--accent);
  background: var(--accent-dim);
  border-color: var(--accent);
}

.gallery__filter-count {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  padding: 2px 6px;
  background: var(--panel);
  border-radius: 2px;
}

.gallery__filter-btn--active .gallery__filter-count {
  background: rgba(74, 158, 201, 0.3);
}

/* Grid */
.gallery__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-md);
}

/* Gallery Item */
.gallery__item {
  background: var(--panel);
  border: 1px solid var(--line);
  cursor: pointer;
  transition: all var(--transition-fast);
  overflow: hidden;
}

.gallery__item:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.gallery__thumbnail {
  position: relative;
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.gallery__thumbnail-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(10, 22, 40, 0.7);
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.gallery__item:hover .gallery__thumbnail-overlay {
  opacity: 1;
}

.gallery__thumbnail-overlay svg {
  width: 48px;
  height: 48px;
  color: var(--accent);
}

.gallery__classification {
  position: absolute;
  top: var(--space-sm);
  right: var(--space-sm);
  font-family: var(--font-display);
  font-size: 9px;
  padding: 4px 8px;
  border-radius: 2px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.gallery__classification--secret {
  background: rgba(245, 158, 11, 0.9);
  color: #000;
}

.gallery__classification--confidential {
  background: rgba(74, 158, 201, 0.9);
  color: #000;
}

.gallery__classification--unclassified {
  background: rgba(138, 158, 176, 0.9);
  color: #000;
}

.gallery__item-info {
  padding: var(--space-md);
}

.gallery__item-title {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--text);
  margin: 0 0 var(--space-sm);
  letter-spacing: 0.02em;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.gallery__item-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.gallery__item-category {
  font-family: var(--font-display);
  font-size: 10px;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.gallery__item-date {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--muted);
}

/* Lightbox */
.gallery__lightbox {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(10, 22, 40, 0.95);
  backdrop-filter: blur(10px);
  padding: var(--space-lg);
}

.gallery__lightbox-content {
  position: relative;
  max-width: 900px;
  width: 100%;
  background: var(--panel);
  border: 1px solid var(--line);
  max-height: 90vh;
  overflow-y: auto;
}

.gallery__lightbox-close {
  position: absolute;
  top: var(--space-md);
  right: var(--space-md);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-secondary);
  border: 1px solid var(--line);
  color: var(--text);
  cursor: pointer;
  z-index: 10;
  transition: all var(--transition-fast);
}

.gallery__lightbox-close:hover {
  background: var(--danger);
  border-color: var(--danger);
  color: white;
}

.gallery__lightbox-close svg {
  width: 20px;
  height: 20px;
}

.gallery__lightbox-image {
  position: relative;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gallery__lightbox-info {
  padding: var(--space-lg);
}

.gallery__lightbox-title {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--text);
  margin: 0 0 var(--space-md);
  letter-spacing: 0.05em;
}

.gallery__lightbox-meta {
  display: flex;
  gap: var(--space-md);
  margin-bottom: var(--space-md);
}

.gallery__lightbox-category {
  font-family: var(--font-display);
  font-size: var(--text-sm);
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.gallery__lightbox-date {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--muted);
}

.gallery__lightbox-description {
  font-family: var(--font-body);
  font-size: var(--text-base);
  color: var(--text-secondary);
  line-height: 1.7;
  margin: 0 0 var(--space-lg);
}

.gallery__lightbox-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.gallery__tag {
  padding: var(--space-xs) var(--space-sm);
  background: var(--bg-secondary);
  border: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--muted);
}

/* Responsive */
@media (max-width: 768px) {
  .gallery__header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-md);
  }

  .gallery__grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }

  .gallery__lightbox-image {
    height: 250px;
  }
}

@media (max-width: 600px) {
  .gallery {
    padding: var(--space-md);
  }

  .gallery__title {
    font-size: var(--text-2xl);
  }

  .gallery__grid {
    grid-template-columns: 1fr;
  }

  .gallery__lightbox {
    padding: var(--space-sm);
  }

  .gallery__lightbox-content {
    max-height: 95vh;
  }
}
