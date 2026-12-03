import { onUnmounted, ref } from 'vue'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { db } from '../firebase'

// Écoute en temps réel les événements et les votes de l'étudiant connecté
export function useEvents(userId) {
  const events = ref([])
  const myVotes = ref({})
  const loading = ref(true)
  const error = ref('')

  const fail = () => {
    error.value = 'Impossible de charger les données.'
    loading.value = false
  }

  const stopEvents = onSnapshot(collection(db, 'events'), (snap) => {
    events.value = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    loading.value = false
  }, fail)

  const mine = query(collection(db, 'votes'), where('userId', '==', userId))
  const stopVotes = onSnapshot(mine, (snap) => {
    myVotes.value = Object.fromEntries(snap.docs.map((d) => [d.data().eventId, d.data().vote]))
  }, fail)

  onUnmounted(() => {
    stopEvents()
    stopVotes()
  })

  return { events, myVotes, loading, error }
}
