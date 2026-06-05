<template>
  <section class="checkout-intro">
    <p class="step">STEP 3 OF 3</p>
    <h1>Set up your payment</h1>
    <p class="intro-text">
      Your membership starts as soon as you complete payment. You can cancel anytime in account
      settings.
    </p>
  </section>
</template>

<style scoped>
.checkout-intro {
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: clamp(24px, 3vw, 34px);
  background: linear-gradient(160deg, rgba(21, 21, 29, 0.96), rgba(16, 17, 24, 0.92));
  box-shadow: var(--shadow);
}

.step {
  margin: 0 0 8px;
  color: #ffb3b7;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-size: 0.78rem;
}

.checkout-intro h1 {
  margin: 0;
  font-size: clamp(2rem, 4.8vw, 3.1rem);
  line-height: 1.05;
}

.intro-text {
  margin: 14px 0 0;
  color: var(--muted);
  line-height: 1.6;
  max-width: 38ch;
}

@media (max-width: 540px) {
  .checkout-intro h1 {
    font-size: 2rem;
  }
}
</style>