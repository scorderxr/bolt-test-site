/* ===========================================
   BACKGROUND FX CANVAS
   Persistent animation behind all content
   =========================================== */

.bg-fx-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 0;
  pointer-events: none;
}

/* Reduced motion: hide FX entirely */
@media (prefers-reduced-motion: reduce) {
  .bg-fx-canvas {
    display: none;
  }
}
