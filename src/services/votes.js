import { doc, increment, runTransaction, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'

// L'identifiant "eventId_userId" garantit un seul vote par étudiant et par événement.
export const voteId = (eventId, userId) => `${eventId}_${userId}`

// Le vote et le compteur sont écrits ensemble (transaction atomique).
export async function castVote(eventId, userId, choice) {
  const voteRef = doc(db, 'votes', voteId(eventId, userId))
  const eventRef = doc(db, 'events', eventId)

  await runTransaction(db, async (tx) => {
    if ((await tx.get(voteRef)).exists()) throw new Error('Vous avez déjà voté.')

    tx.set(voteRef, { eventId, userId, vote: choice, createdAt: serverTimestamp() })
    tx.update(eventRef, {
      [choice === 'yes' ? 'yesVotes' : 'noVotes']: increment(1),
      updatedAt: serverTimestamp(),
    })
  })
}
