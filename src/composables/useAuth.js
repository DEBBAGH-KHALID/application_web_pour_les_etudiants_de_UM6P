import { ref } from 'vue'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { auth } from '../firebase'

// Domaine universitaire autorisé (à garder identique dans firestore.rules)
export const DOMAIN = '@um6p.ma'

const user = ref(null)

// Résolue quand Firebase a restauré la session (utilisée par le routeur)
export const authReady = new Promise((resolve) => {
  onAuthStateChanged(auth, (u) => {
    user.value = u
    resolve()
  })
})

export function useAuth() {
  async function register(email, password) {
    if (!email.toLowerCase().endsWith(DOMAIN)) {
      throw new Error(`Utilisez votre adresse ${DOMAIN}.`)
    }
    const { user: created } = await createUserWithEmailAndPassword(auth, email, password)
    await sendEmailVerification(created)
  }
  const login = (email, password) => signInWithEmailAndPassword(auth, email, password)
  const logout = () => signOut(auth)
  const resend = () => sendEmailVerification(auth.currentUser)

  return { user, register, login, logout, resend }
}
