<script setup>
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth'

const { user, resend } = useAuth()
const message = ref('')

// Recharge le compte et le jeton pour que les règles Firestore voient la vérification
async function check() {
  await user.value.reload()
  if (!user.value.emailVerified) {
    message.value = "L'adresse n'est pas encore vérifiée."
    return
  }
  await user.value.getIdToken(true)
  window.location.assign('/')
}

async function sendAgain() {
  try {
    await resend()
    message.value = 'E-mail renvoyé.'
  } catch {
    message.value = 'Envoi impossible, réessayez plus tard.'
  }
}
</script>

<template>
  <section class="card">
    <h2>Vérifiez votre e-mail</h2>
    <p>Cliquez sur le lien envoyé à {{ user?.email }} (pensez aux courriers indésirables).</p>
    <button @click="check">J'ai vérifié</button>
    <button class="link" @click="sendAgain">Renvoyer l'e-mail</button>
    <p role="status">{{ message }}</p>
  </section>
</template>
