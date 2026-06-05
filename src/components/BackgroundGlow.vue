<template>
  <div class="background-glow" aria-hidden="true"></div>
</template>

<style scoped>
.background-glow {
  position: fixed;
  inset: -40% -20% auto;
  height: 80vh;
  background: linear-gradient(130deg, rgba(229, 9, 20, 0.22), rgba(70, 114, 238, 0.08));
  filter: blur(48px);
  z-index: -1;
  animation: pulse 8s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.45;
    transform: translateY(0) scale(1);
  }

  50% {
    opacity: 0.8;
    transform: translateY(6px) scale(1.05);
  }
}
</style>