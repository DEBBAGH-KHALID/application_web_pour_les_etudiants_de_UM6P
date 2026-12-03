<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { DOMAIN, useAuth } from '../composables/useAuth'

const router = useRouter()
const { login, register } = useAuth()

const email = ref('')
const password = ref('')
const isRegister = ref(false)
const error = ref('')
const busy = ref(false)

const messages = {
  'auth/email-already-in-use': 'Un compte existe déjà avec cet e-mail.',
  'auth/invalid-credential': 'E-mail ou mot de passe incorrect.',
  'auth/weak-password': 'Mot de passe trop faible (6 caractères minimum).',
}

async function submit() {
  error.value = ''
  busy.value = true
  try {
    const action = isRegister.value ? register : login
    await action(email.value.trim(), password.value)
    router.push('/')
  } catch (e) {
    error.value = messages[e.code] ?? e.message
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="card" @submit.prevent="submit">
    <h2>{{ isRegister ? 'Inscription' : 'Connexion' }}</h2>
    <label>E-mail universitaire
      <input v-model="email" type="email" :placeholder="'prenom.nom' + DOMAIN" required />
    </label>
    <label>Mot de passe
      <input v-model="password" type="password" minlength="6" required />
    </label>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <button :disabled="busy">{{ isRegister ? "S'inscrire" : 'Se connecter' }}</button>
    <button type="button" class="link" @click="isRegister = !isRegister">
      {{ isRegister ? "J'ai déjà un compte" : 'Créer un compte' }}
    </button>
  </form>
</template>
