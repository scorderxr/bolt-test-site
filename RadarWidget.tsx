.page-transition {
  animation: pageReveal 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes pageReveal {
  0% {
    opacity: 0;
    transform: scale(0.98) translateY(8px);
    filter: blur(4px) brightness(0.8);
  }
  40% {
    opacity: 0.6;
    filter: blur(2px) brightness(0.9);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0px) brightness(1);
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .page-transition {
    animation: none;
  }
}
