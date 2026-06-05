<template>
  <header class="topbar">
    <a class="brand" href="#">Netflix</a>
    <div class="secure-badge">Secure Checkout</div>
  </header>
</template>

<style scoped>
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px clamp(16px, 4vw, 54px);
  background: rgba(9, 9, 11, 0.88);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.brand {
  text-decoration: none;
  color: var(--accent);
  font-size: clamp(1.35rem, 2vw, 1.7rem);
  letter-spacing: 0.08em;
  font-weight: 900;
  font-family: Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif;
}

.secure-badge {
  font-size: 0.85rem;
  color: #ffe8ea;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 8px 12px;
  background: rgba(20, 21, 30, 0.8);
}
</style>