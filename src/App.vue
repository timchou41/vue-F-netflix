<script setup>
import BackgroundGlow from './components/BackgroundGlow.vue'
import CheckoutFooter from './components/CheckoutFooter.vue'
import CheckoutHeader from './components/CheckoutHeader.vue'
import CheckoutIntro from './components/CheckoutIntro.vue'
import PaymentForm from './components/PaymentForm.vue'
</script>

<template>
  <BackgroundGlow />
  <CheckoutHeader />

  <main class="checkout-layout">
    <CheckoutIntro />
    <PaymentForm />
  </main>

  <CheckoutFooter />
</template>

<style scoped>
:global(:root) {
  --bg: #0a0a0d;
  --surface: #15151b;
  --surface-soft: #1e1f28;
  --text: #f5f5f6;
  --muted: #babcc5;
  --accent: #e50914;
  --accent-soft: #ff5a63;
  --line: #2d2f38;
  --radius: 16px;
  --shadow: 0 24px 48px rgba(0, 0, 0, 0.35);
}

:global(*) {
  box-sizing: border-box;
}

:global(html),
:global(body) {
  margin: 0;
  padding: 0;
  color: var(--text);
  background: radial-gradient(circle at 12% 5%, #430b11 0%, transparent 28%),
    radial-gradient(circle at 85% 12%, #19223a 0%, transparent 22%),
    linear-gradient(180deg, #08080b 0%, #11121a 100%);
  font-family: 'Segoe UI', 'Noto Sans', sans-serif;
}

:global(body) {
  min-height: 100vh;
  overflow-x: hidden;
}

main {
  width: min(1050px, 94vw);
  margin: 0 auto;
  padding: 40px 0 64px;
}

.checkout-layout {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 22px;
  align-items: start;
}

@media (max-width: 900px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }
}
</style>
