import { readFileSync } from 'node:fs'
import { cert, initializeApp } from 'firebase-admin/app'
import { getFirestore, Timestamp } from 'firebase-admin/firestore'

const key = JSON.parse(readFileSync('./serviceAccountKey.json', 'utf8'))
initializeApp({ credential: cert(key) })
const db = getFirestore()

// [identifiant, titre, description, date, prix (0 = gratuit)]

const events = [
  ['forum-entreprises', 'Forum des entreprises', 'Rencontrez des recruteurs et trouvez un stage', '2027-01-22T09:00:00', 0],
  ['tournoi-foot', 'Tournoi de football', 'Compétition entre les filières', '2027-01-30T14:00:00', 30],
  ['atelier-vue', 'Atelier Vue.js', 'Créez votre première application web', '2027-02-12T15:00:00', 0],
  ['conference-cyber', 'Conférence cybersécurité', 'Les bonnes pratiques pour se protéger', '2027-02-19T10:00:00', 0],
  ['soiree-cinema', 'Soirée cinéma', 'Projection suivie d\'un débat', '2027-02-26T19:00:00', 20],
  ['robotique', 'Compétition de robotique', 'Les équipes présentent leurs robots', '2027-03-06T09:00:00', 50],
  ['journee-culturelle', 'Journée culturelle', 'Musique, cuisine et traditions', '2027-03-20T11:00:00', 0],
  ['startup-weekend', 'Startup Weekend', 'Transformez une idée en projet', '2027-04-03T09:00:00', 150],
  ['marathon', 'Course solidaire', '5 km au profit d\'une association', '2027-04-17T08:00:00', 40],
  ['gala', 'Gala des étudiants', 'Dîner et remise des prix', '2027-05-15T20:00:00', 200],
]

for (const [id, title, description, date, price] of events) {
  try {
    // create() n'écrase pas un événement existant (les votes sont préservés)
    await db.collection('events').doc(id).create({
      title,
      description,
      date: Timestamp.fromDate(new Date(date)),
      img: `https://picsum.photos/seed/${id}/600/300`,
      isFree: price === 0,
      Price: price,
      yesVotes: 0,
      noVotes: 0,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    })
    console.log('Ajouté :', title)
  } catch (e) {
    console.log('Ignoré :', title, '-', e.message)
  }
}