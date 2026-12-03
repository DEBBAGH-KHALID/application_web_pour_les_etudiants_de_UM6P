<script setup>
import { useRouter } from 'vue-router'
import { useAuth } from './composables/useAuth'

const router = useRouter()
const { user, logout } = useAuth()

async function signOutAndLeave() {
  await logout()
  router.push('/login')
}
</script>

<template>
  <header>
    <h1>Vote UM6P</h1>
    <div v-if="user">
      <span>{{ user.email }}</span>
      <button @click="signOutAndLeave">Déconnexion</button>
    </div>
  </header>
  <main>
    <RouterView />
  </main>
</template>
