<script setup>
import EventCard from '../components/EventCard.vue'
import { useAuth } from '../composables/useAuth'
import { useEvents } from '../composables/useEvents'

const { user } = useAuth()
const userId = user.value.uid
const { events, myVotes, loading, error } = useEvents(userId)
</script>

<template>
  <p v-if="loading">Chargement…</p>
  <p v-else-if="error" class="error" role="alert">{{ error }}</p>
  <p v-else-if="!events.length">Aucun événement pour le moment.</p>
  <div v-else class="grid">
    <EventCard v-for="e in events" :key="e.id" :event="e" :user-id="userId" :my-vote="myVotes[e.id]" />
  </div>
</template>
