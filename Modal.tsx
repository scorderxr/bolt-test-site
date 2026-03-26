/* ===========================================
   JET REVEAL — Spotlight reveal on hover
   =========================================== */

.jet-reveal {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.jet-reveal__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* Reduced motion: just show jet faintly */
@media (prefers-reduced-motion: reduce) {
  .jet-reveal__canvas {
    opacity: 0.08;
  }
}
