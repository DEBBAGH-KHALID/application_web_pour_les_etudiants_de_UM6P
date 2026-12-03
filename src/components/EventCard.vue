<script setup>
import { computed, ref } from 'vue'
import { castVote } from '../services/votes'

const props = defineProps({
  event: { type: Object, required: true },
  userId: { type: String, required: true },
  myVote: { type: String, default: '' },
})

const busy = ref(false)
const error = ref('')

// Accepte un Timestamp Firestore ou une chaîne ISO
const date = computed(() => {
  const d = props.event.date?.toDate?.() ?? new Date(props.event.date)
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })
})

async function vote(choice) {
  busy.value = true
  error.value = ''
  try {
    await castVote(props.event.id, props.userId, choice)
  } catch {
    error.value = "Le vote n'a pas été enregistré."
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <article class="card">
    <img v-if="event.img" :src="event.img" :alt="event.title" />
    <h2>{{ event.title }}</h2>
    <p>{{ event.description }}</p>
    <p><strong>{{ date }}</strong></p>
    <p>{{ event.isFree ? 'Gratuit' : `${event.Price} DH` }}</p>
    <p aria-live="polite">Yes : {{ event.yesVotes }} · No : {{ event.noVotes }}</p>
    <p v-if="myVote">Votre vote : {{ myVote === 'yes' ? 'Yes' : 'No' }}</p>
    <div v-else class="actions">
      <button :disabled="busy" @click="vote('yes')">Yes</button>
      <button :disabled="busy" class="no" @click="vote('no')">No</button>
    </div>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
  </article>
</template>
