<script setup>
import { ref } from 'vue'

const fullName = ref('')
const email = ref('')
const cardNumber = ref('')
const expiry = ref('')
const cvv = ref('')
const zip = ref('')
const autoRenew = ref(true)
const formMessage = ref('')

function cleanDigits(value) {
  return value.replace(/\D/g, '')
}

function formatCardNumber(value) {
  return cleanDigits(value)
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim()
}

function formatExpiry(value) {
  const digits = cleanDigits(value).slice(0, 4)

  if (digits.length < 3) {
    return digits
  }

  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

function luhnCheck(cardDigits) {
  let sum = 0
  let shouldDouble = false

  for (let index = cardDigits.length - 1; index >= 0; index -= 1) {
    let digit = Number(cardDigits[index])

    if (shouldDouble) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    shouldDouble = !shouldDouble
  }

  return sum % 10 === 0
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function validateExpiry(value) {
  const match = value.match(/^(\d{2})\/(\d{2})$/)

  if (!match) {
    return false
  }

  const month = Number(match[1])
  const year = Number(`20${match[2]}`)
  const today = new Date()
  const currentMonth = today.getMonth() + 1
  const currentYear = today.getFullYear()

  if (month < 1 || month > 12) {
    return false
  }

  if (year < currentYear) {
    return false
  }

  if (year === currentYear && month < currentMonth) {
    return false
  }

  return true
}

function onCardNumberInput(event) {
  cardNumber.value = formatCardNumber(event.target.value)
}

function onExpiryInput(event) {
  expiry.value = formatExpiry(event.target.value)
}

function onCvvInput(event) {
  cvv.value = cleanDigits(event.target.value).slice(0, 4)
}

function onZipInput(event) {
  zip.value = event.target.value.replace(/[^\w\-\s]/g, '').slice(0, 10)
}

function handleSubmit() {
  const trimmedName = fullName.value.trim()
  const trimmedEmail = email.value.trim()
  const cardDigits = cleanDigits(cardNumber.value)
  const trimmedExpiry = expiry.value.trim()
  const cvvDigits = cleanDigits(cvv.value)
  const trimmedZip = zip.value.trim()

  if (trimmedName.length < 2) {
    formMessage.value = 'Please enter your full name.'
    return
  }

  if (!validateEmail(trimmedEmail)) {
    formMessage.value = 'Please enter a valid email address.'
    return
  }

  if (cardDigits.length !== 16 || !luhnCheck(cardDigits)) {
    formMessage.value = 'Please enter a valid 16-digit card number.'
    return
  }

  if (!validateExpiry(trimmedExpiry)) {
    formMessage.value = 'Please enter a valid future expiry date (MM/YY).'
    return
  }

  if (cvvDigits.length < 3 || cvvDigits.length > 4) {
    formMessage.value = 'Please enter a valid security code.'
    return
  }

  if (trimmedZip.length < 3) {
    formMessage.value = 'Please enter your billing ZIP.'
    return
  }

  formMessage.value = 'Payment details validated. Membership is ready to start.'

  fullName.value = ''
  email.value = ''
  cardNumber.value = ''
  expiry.value = ''
  cvv.value = ''
  zip.value = ''
  autoRenew.value = true
}
</script>

<template>
  <section class="checkout-card" aria-labelledby="paymentTitle">
    <h2 id="paymentTitle">Credit or Debit Card</h2>

    <form class="payment-form" novalidate @submit.prevent="handleSubmit">
      <div class="field-grid">
        <label class="field">
          <span>Full name</span>
          <input v-model="fullName" name="fullName" type="text" autocomplete="cc-name" required />
        </label>

        <label class="field">
          <span>Email</span>
          <input v-model="email" name="email" type="email" autocomplete="email" required />
        </label>

        <label class="field field-full">
          <span>Card number</span>
          <input
            :value="cardNumber"
            name="cardNumber"
            type="text"
            inputmode="numeric"
            maxlength="19"
            placeholder="1234 5678 9012 3456"
            autocomplete="cc-number"
            required
            @input="onCardNumberInput"
          />
        </label>

        <label class="field">
          <span>Expiry date</span>
          <input
            :value="expiry"
            name="expiry"
            type="text"
            inputmode="numeric"
            maxlength="5"
            placeholder="MM/YY"
            autocomplete="cc-exp"
            required
            @input="onExpiryInput"
          />
        </label>

        <label class="field">
          <span>Security code</span>
          <input
            :value="cvv"
            name="cvv"
            type="password"
            inputmode="numeric"
            maxlength="4"
            placeholder="CVV"
            autocomplete="cc-csc"
            required
            @input="onCvvInput"
          />
        </label>

        <label class="field field-full">
          <span>Billing ZIP</span>
          <input
            :value="zip"
            name="zip"
            type="text"
            autocomplete="postal-code"
            required
            @input="onZipInput"
          />
        </label>
      </div>

      <label class="checkbox-row" for="autoRenew">
        <input id="autoRenew" v-model="autoRenew" name="autoRenew" type="checkbox" />
        <span>Enable auto-renewal every month</span>
      </label>

      <div class="total-row">
        <span>Premium Plan</span>
        <strong>TWD 390 / month</strong>
      </div>

      <button class="btn btn-primary" type="submit">Start Membership</button>
      <p id="formMessage" class="form-message" aria-live="polite">{{ formMessage }}</p>
    </form>
  </section>
</template>

<style scoped>
.checkout-card {
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: clamp(22px, 3vw, 32px);
  background: linear-gradient(180deg, rgba(20, 20, 28, 0.95), rgba(14, 15, 22, 0.95));
  box-shadow: var(--shadow);
}

.checkout-card h2 {
  margin: 0 0 16px;
  font-size: 1.35rem;
}

.payment-form {
  display: grid;
  gap: 14px;
}

.field-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field span {
  font-size: 0.88rem;
  color: #e8e9ed;
}

.field input {
  padding: 12px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: rgba(17, 18, 26, 0.92);
  color: var(--text);
}

.field-full {
  grid-column: 1 / -1;
}

.checkbox-row {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
  font-size: 0.92rem;
}

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 12px;
  background: rgba(14, 14, 20, 0.8);
}

.total-row strong {
  color: #ffe7e9;
}

.btn {
  border-radius: 12px;
  border: 1px solid transparent;
  color: var(--text);
  padding: 12px 16px;
  font-size: 1rem;
  cursor: pointer;
  width: 100%;
  transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-primary {
  background: linear-gradient(135deg, var(--accent), var(--accent-soft));
  box-shadow: 0 8px 24px rgba(229, 9, 20, 0.35);
  font-weight: 700;
}

.form-message {
  min-height: 1.5em;
  font-size: 0.92rem;
  color: #ffcfd2;
}

@media (max-width: 540px) {
  .field-grid {
    grid-template-columns: 1fr;
  }
}
</style>