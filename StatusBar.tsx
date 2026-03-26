/* =====================================================
   PILOT PROFILE MODAL - AVIATION HUD THEME
   Fixed overlay with portal rendering
   ===================================================== */

/* Overlay - Fixed fullscreen */
.pp-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(5, 12, 23, 0);
  backdrop-filter: blur(0px);
  opacity: 0;
  transition: all 0.35s ease-out;
}

.pp-overlay--active {
  background: rgba(5, 12, 23, 0.9);
  backdrop-filter: blur(8px);
  opacity: 1;
}

/* Modal Container */
.pp-modal {
  position: relative;
  width: 100%;
  max-width: 1000px;
  max-height: 85vh;
  background: linear-gradient(180deg, #0d1f35 0%, #0a1628 100%);
  border: 1px solid rgba(74, 158, 201, 0.3);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 
    0 0 0 1px rgba(74, 158, 201, 0.1),
    0 25px 60px rgba(0, 0, 0, 0.5),
    0 0 80px rgba(74, 158, 201, 0.08);
  transform: scale(0.9) translateY(30px);
  opacity: 0;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.pp-modal--active {
  transform: scale(1) translateY(0);
  opacity: 1;
}

/* Close Button */
.pp-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 100;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(10, 22, 40, 0.9);
  border: 1px solid rgba(74, 158, 201, 0.3);
  border-radius: 4px;
  color: #8a9eb0;
  cursor: pointer;
  transition: all 0.2s;
}

.pp-close:hover {
  background: rgba(239, 68, 68, 0.2);
  border-color: #ef4444;
  color: #ef4444;
}

.pp-close svg { width: 18px; height: 18px; }

/* Background FX */
.pp-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.pp-bg__grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(74, 158, 201, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(74, 158, 201, 0.03) 1px, transparent 1px);
  background-size: 25px 25px;
}

.pp-bg__scanline {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(74, 158, 201, 0.6), transparent);
  animation: ppScan 3s linear infinite;
}

@keyframes ppScan {
  0% { top: 0; opacity: 0; }
  10% { opacity: 0.8; }
  90% { opacity: 0.8; }
  100% { top: 100%; opacity: 0; }
}

/* Corners */
.pp-bg__corner { position: absolute; width: 20px; height: 20px; }
.pp-bg__corner::before, .pp-bg__corner::after { content: ''; position: absolute; background: #4a9ec9; }
.pp-bg__corner--tl { top: 0; left: 0; }
.pp-bg__corner--tl::before { top: 0; left: 0; width: 15px; height: 2px; }
.pp-bg__corner--tl::after { top: 0; left: 0; width: 2px; height: 15px; }
.pp-bg__corner--tr { top: 0; right: 0; }
.pp-bg__corner--tr::before { top: 0; right: 0; width: 15px; height: 2px; }
.pp-bg__corner--tr::after { top: 0; right: 0; width: 2px; height: 15px; }
.pp-bg__corner--bl { bottom: 0; left: 0; }
.pp-bg__corner--bl::before { bottom: 0; left: 0; width: 15px; height: 2px; }
.pp-bg__corner--bl::after { bottom: 0; left: 0; width: 2px; height: 15px; }
.pp-bg__corner--br { bottom: 0; right: 0; }
.pp-bg__corner--br::before { bottom: 0; right: 0; width: 15px; height: 2px; }
.pp-bg__corner--br::after { bottom: 0; right: 0; width: 2px; height: 15px; }

/* ===== HEADER ===== */
.pp-header {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 1.5rem 2rem;
  padding-right: 4rem;
  background: linear-gradient(180deg, rgba(74, 158, 201, 0.1) 0%, transparent 100%);
  border-bottom: 1px solid rgba(74, 158, 201, 0.15);
  min-height: 180px;
}

.pp-header__left {
  display: flex;
  gap: 1.25rem;
  flex: 1;
  z-index: 2;
}

/* Avatar */
.pp-avatar {
  position: relative;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  border: 3px solid #4a9ec9;
  background: linear-gradient(135deg, #122742 0%, #0a1628 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 0 20px rgba(74, 158, 201, 0.3);
}

.pp-avatar__initials {
  font-family: 'Teko', sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
  color: #4a9ec9;
  letter-spacing: 0.05em;
}

.pp-avatar__status {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid #0a1628;
}

.pp-avatar__ring {
  position: absolute;
  inset: -6px;
  border: 1px solid #4a9ec9;
  border-radius: 50%;
  opacity: 0;
  animation: ringPulse 2s ease-out infinite;
}

@keyframes ringPulse {
  0% { transform: scale(0.9); opacity: 0.5; }
  100% { transform: scale(1.2); opacity: 0; }
}

/* Header Info */
.pp-header__info { display: flex; flex-direction: column; gap: 0.25rem; }
.pp-header__row { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; }

.pp-callsign {
  font-family: 'Teko', sans-serif;
  font-size: 2rem;
  font-weight: 600;
  color: #4a9ec9;
  letter-spacing: 0.1em;
  line-height: 1;
  text-shadow: 0 0 15px rgba(74, 158, 201, 0.4);
}

.pp-status {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.25rem 0.6rem;
  border: 1px solid;
  border-radius: 2px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.pp-status__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  animation: statusBlink 2s ease-in-out infinite;
}

@keyframes statusBlink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.pp-name {
  font-family: 'Roboto', sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  color: #e8f4fc;
  margin: 0;
}

.pp-rank {
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  color: #8a9eb0;
  margin: 0;
}

/* Quick Stats */
.pp-quickstats {
  display: flex;
  gap: 1rem;
  margin-top: 0.75rem;
}

.pp-quickstat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.5rem 0.75rem;
  background: rgba(74, 158, 201, 0.05);
  border: 1px solid rgba(74, 158, 201, 0.15);
  border-radius: 2px;
}

.pp-quickstat__val {
  font-family: 'Teko', sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  color: #4a9ec9;
  line-height: 1;
}

.pp-quickstat__lbl {
  font-family: 'Roboto Mono', monospace;
  font-size: 0.55rem;
  color: #5a7a8a;
  letter-spacing: 0.1em;
  margin-top: 0.2rem;
}

/* ===== AIRCRAFT IMAGE - TOP RIGHT ===== */
.pp-header__aircraft {
  position: absolute;
  top: 0.5rem;
  right: 3.5rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  z-index: 1;
}

.pp-header__aircraft-img {
  width: 280px;
  height: auto;
  max-height: 140px;
  object-fit: contain;
  filter: drop-shadow(0 5px 20px rgba(0, 0, 0, 0.4)) drop-shadow(0 0 30px rgba(74, 158, 201, 0.15));
  animation: aircraftHover 4s ease-in-out infinite;
  mix-blend-mode: lighten;
}

@keyframes aircraftHover {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-6px) rotate(0.5deg); }
}

.pp-header__aircraft-label {
  margin-top: 0.25rem;
  text-align: right;
}

.pp-header__aircraft-name {
  font-family: 'Teko', sans-serif;
  font-size: 0.9rem;
  color: #8a9eb0;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

/* ===== TABS ===== */
.pp-tabs {
  display: flex;
  background: rgba(10, 22, 40, 0.6);
  border-bottom: 1px solid rgba(74, 158, 201, 0.15);
  padding: 0 1rem;
}

.pp-tab {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.9rem 1.25rem;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: #5a7a8a;
  font-family: 'Roboto', sans-serif;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  text-transform: capitalize;
}

.pp-tab svg { width: 16px; height: 16px; opacity: 0.6; }
.pp-tab:hover { color: #c5d4e0; background: rgba(74, 158, 201, 0.05); }
.pp-tab:hover svg { opacity: 1; }
.pp-tab--active { color: #4a9ec9; border-bottom-color: #4a9ec9; }
.pp-tab--active svg { opacity: 1; color: #4a9ec9; }

/* ===== CONTENT ===== */
.pp-content {
  flex: 1;
  overflow-y: auto;
  padding: 1.25rem 1.5rem;
  scrollbar-width: thin;
  scrollbar-color: #4a9ec9 #0d1f35;
}

.pp-content::-webkit-scrollbar { width: 5px; }
.pp-content::-webkit-scrollbar-track { background: #0d1f35; }
.pp-content::-webkit-scrollbar-thumb { background: #4a9ec9; border-radius: 3px; }

/* Section */
.pp-section { margin-bottom: 1.5rem; }
.pp-section:last-child { margin-bottom: 0; }
.pp-section__title {
  font-family: 'Teko', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  color: #c5d4e0;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin: 0 0 0.75rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(74, 158, 201, 0.15);
}

/* Data Grid */
.pp-data-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.6rem;
}

.pp-data {
  display: flex;
  flex-direction: column;
  padding: 0.6rem;
  background: rgba(74, 158, 201, 0.03);
  border: 1px solid rgba(74, 158, 201, 0.1);
  border-radius: 2px;
}

.pp-data__lbl {
  font-family: 'Roboto Mono', monospace;
  font-size: 0.6rem;
  color: #5a7a8a;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.pp-data__val {
  font-family: 'Roboto', sans-serif;
  font-size: 0.85rem;
  color: #e8f4fc;
  margin-top: 0.2rem;
}

/* Medical */
.pp-medical { display: flex; gap: 0.75rem; flex-wrap: wrap; }
.pp-medical__item {
  display: flex;
  flex-direction: column;
  padding: 0.6rem 1rem;
  background: rgba(74, 158, 201, 0.03);
  border: 1px solid rgba(74, 158, 201, 0.1);
  border-radius: 2px;
  flex: 1;
  min-width: 100px;
}
.pp-medical__lbl { font-family: 'Roboto Mono', monospace; font-size: 0.6rem; color: #5a7a8a; letter-spacing: 0.1em; }
.pp-medical__val { font-family: 'Roboto Mono', monospace; font-size: 0.85rem; color: #e8f4fc; margin-top: 0.2rem; }
.pp-medical__val--good { color: #4ade80; }

/* Decorations */
.pp-decorations { display: flex; flex-direction: column; gap: 0.4rem; }
.pp-decoration {
  padding: 0.5rem 0.75rem;
  background: linear-gradient(90deg, rgba(245, 158, 11, 0.1) 0%, transparent 100%);
  border-left: 2px solid #f59e0b;
  font-family: 'Roboto', sans-serif;
  font-size: 0.8rem;
  color: #e8f4fc;
}

/* Tags */
.pp-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.pp-tag {
  padding: 0.4rem 0.75rem;
  background: rgba(74, 158, 201, 0.1);
  border: 1px solid #4a9ec9;
  border-radius: 2px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.7rem;
  color: #4a9ec9;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* Certifications */
.pp-certs { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 0.4rem; }
.pp-cert {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background: rgba(74, 222, 128, 0.05);
  border: 1px solid rgba(74, 222, 128, 0.2);
  border-radius: 2px;
  font-family: 'Roboto', sans-serif;
  font-size: 0.75rem;
  color: #e8f4fc;
}
.pp-cert svg { width: 14px; height: 14px; color: #4ade80; flex-shrink: 0; }

/* ===== AIRCRAFT TAB ===== */
.pp-aircraft { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
.pp-aircraft__showcase { display: flex; flex-direction: column; gap: 0.75rem; }

.pp-aircraft__imgwrap {
  position: relative;
  aspect-ratio: 16/10;
  background: linear-gradient(180deg, rgba(74, 158, 201, 0.05) 0%, transparent 50%);
  border: 1px solid rgba(74, 158, 201, 0.2);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.pp-aircraft__glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, rgba(74, 158, 201, 0.2) 0%, transparent 70%);
  animation: acGlow 3s ease-in-out infinite;
}

@keyframes acGlow {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

.pp-aircraft__img {
  position: relative;
  z-index: 2;
  max-width: 90%;
  max-height: 90%;
  object-fit: contain;
  filter: drop-shadow(0 10px 25px rgba(0, 0, 0, 0.4));
  animation: acFloat 4s ease-in-out infinite;
  mix-blend-mode: lighten;
}

@keyframes acFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.pp-aircraft__scan {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, #4a9ec9, transparent);
  z-index: 3;
  animation: acScan 2.5s linear infinite;
}

@keyframes acScan {
  0% { top: 0; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { top: 100%; opacity: 0; }
}

.pp-aircraft__plate {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.75rem;
  background: rgba(74, 158, 201, 0.05);
  border: 1px solid rgba(74, 158, 201, 0.2);
  border-radius: 2px;
}

.pp-aircraft__plate-name {
  font-family: 'Teko', sans-serif;
  font-size: 1.3rem;
  color: #4a9ec9;
  letter-spacing: 0.05em;
}

.pp-aircraft__plate-sub {
  font-family: 'Roboto Mono', monospace;
  font-size: 0.6rem;
  color: #5a7a8a;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

/* Spec List */
.pp-speclist { display: flex; flex-direction: column; gap: 0.5rem; }
.pp-specrow {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: rgba(74, 158, 201, 0.03);
  border: 1px solid rgba(74, 158, 201, 0.1);
  border-radius: 2px;
}

.pp-specrow__icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(74, 158, 201, 0.1);
  border: 1px solid #4a9ec9;
  border-radius: 2px;
  color: #4a9ec9;
}
.pp-specrow__icon svg { width: 18px; height: 18px; }
.pp-specrow__info { display: flex; flex-direction: column; }
.pp-specrow__lbl { font-family: 'Roboto Mono', monospace; font-size: 0.6rem; color: #5a7a8a; letter-spacing: 0.1em; text-transform: uppercase; }
.pp-specrow__val { font-family: 'Teko', sans-serif; font-size: 1.15rem; color: #e8f4fc; }

/* Armament */
.pp-armament { display: flex; flex-direction: column; gap: 0.4rem; }
.pp-weapon {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem 0.75rem;
  background: rgba(239, 68, 68, 0.05);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 2px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  color: #e8f4fc;
}
.pp-weapon__dot {
  width: 6px;
  height: 6px;
  background: #ef4444;
  border-radius: 50%;
  box-shadow: 0 0 8px rgba(239, 68, 68, 0.5);
}

/* ===== MISSIONS TAB ===== */
.pp-missions__summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.pp-mstat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  background: linear-gradient(180deg, rgba(74, 158, 201, 0.08) 0%, transparent 100%);
  border: 1px solid rgba(74, 158, 201, 0.2);
  border-radius: 4px;
}

.pp-mstat__val {
  font-family: 'Teko', sans-serif;
  font-size: 1.75rem;
  color: #4a9ec9;
  line-height: 1;
}

.pp-mstat__lbl {
  font-family: 'Roboto Mono', monospace;
  font-size: 0.6rem;
  color: #8a9eb0;
  letter-spacing: 0.1em;
  margin-top: 0.3rem;
  text-transform: uppercase;
}

/* Mission List */
.pp-mlist { display: flex; flex-direction: column; gap: 0.5rem; }
.pp-mitem {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: rgba(74, 158, 201, 0.03);
  border: 1px solid rgba(74, 158, 201, 0.1);
  border-radius: 2px;
}

.pp-mitem__icon {
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(74, 158, 201, 0.1);
  border: 2px solid;
  border-radius: 50%;
  color: #4a9ec9;
}
.pp-mitem__icon svg { width: 16px; height: 16px; }
.pp-mitem__info { flex: 1; }
.pp-mitem__name { display: block; font-family: 'Teko', sans-serif; font-size: 1rem; color: #e8f4fc; letter-spacing: 0.05em; }
.pp-mitem__date { font-family: 'Roboto Mono', monospace; font-size: 0.65rem; color: #5a7a8a; }
.pp-mitem__status {
  padding: 0.3rem 0.6rem;
  border-radius: 2px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.1em;
}

/* ===== STATS TAB ===== */
.pp-bars { display: flex; flex-direction: column; gap: 1rem; }
.pp-bar__head { display: flex; justify-content: space-between; margin-bottom: 0.3rem; }
.pp-bar__lbl { font-family: 'Roboto', sans-serif; font-size: 0.85rem; color: #e8f4fc; }
.pp-bar__val { font-family: 'Roboto Mono', monospace; font-size: 0.85rem; color: #4a9ec9; }
.pp-bar__track {
  height: 6px;
  background: rgba(74, 158, 201, 0.1);
  border-radius: 3px;
  overflow: hidden;
}
.pp-bar__fill {
  height: 100%;
  background: linear-gradient(90deg, #4a9ec9 0%, #5eb8e4 100%);
  border-radius: 3px;
  transition: width 0.8s ease-out;
}

/* Rating */
.pp-rating {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1.25rem;
  background: linear-gradient(180deg, rgba(245, 158, 11, 0.08) 0%, transparent 100%);
  border: 1px solid rgba(245, 158, 11, 0.2);
  border-radius: 4px;
}

.pp-rating__stars { display: flex; gap: 0.4rem; }
.pp-rating__star { font-size: 1.75rem; color: rgba(74, 158, 201, 0.2); }
.pp-rating__star--filled { color: #f59e0b; text-shadow: 0 0 15px rgba(245, 158, 11, 0.5); }
.pp-rating__txt {
  font-family: 'Teko', sans-serif;
  font-size: 1.1rem;
  color: #f59e0b;
  letter-spacing: 0.15em;
}

/* Career Grid */
.pp-career { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75rem; }
.pp-career__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem 0.5rem;
  background: rgba(74, 158, 201, 0.05);
  border: 1px solid rgba(74, 158, 201, 0.15);
  border-radius: 2px;
}
.pp-career__val { font-family: 'Teko', sans-serif; font-size: 1.75rem; color: #4a9ec9; line-height: 1; }
.pp-career__lbl { font-family: 'Roboto Mono', monospace; font-size: 0.6rem; color: #5a7a8a; letter-spacing: 0.1em; margin-top: 0.3rem; }

/* ===== FOOTER ===== */
.pp-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1.5rem;
  background: rgba(10, 22, 40, 0.8);
  border-top: 1px solid rgba(74, 158, 201, 0.15);
}

.pp-footer__info { display: flex; gap: 1.5rem; }
.pp-footer__info span { font-family: 'Roboto Mono', monospace; font-size: 0.7rem; color: #5a7a8a; letter-spacing: 0.1em; }

.pp-btn {
  padding: 0.6rem 1.25rem;
  background: #4a9ec9;
  border: 1px solid #4a9ec9;
  border-radius: 2px;
  color: #0a1628;
  font-family: 'Teko', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s;
}

.pp-btn:hover {
  background: #5eb8e4;
  box-shadow: 0 0 20px rgba(74, 158, 201, 0.4);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 900px) {
  .pp-header { flex-direction: column; min-height: auto; padding: 1.25rem; }
  .pp-header__aircraft { position: relative; top: auto; right: auto; align-items: center; margin-top: 1rem; }
  .pp-header__aircraft-img { width: 200px; }
  .pp-aircraft { grid-template-columns: 1fr; }
  .pp-data-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .pp-modal { max-height: 92vh; }
  .pp-header__left { flex-direction: column; align-items: center; text-align: center; }
  .pp-header__info { align-items: center; }
  .pp-header__row { justify-content: center; }
  .pp-quickstats { justify-content: center; }
  .pp-tabs { overflow-x: auto; }
  .pp-tab span { display: none; }
  .pp-tab { padding: 0.75rem 1rem; }
  .pp-data-grid { grid-template-columns: 1fr; }
  .pp-missions__summary { grid-template-columns: 1fr; }
  .pp-career { grid-template-columns: repeat(2, 1fr); }
  .pp-footer { flex-direction: column; gap: 0.75rem; }
}
