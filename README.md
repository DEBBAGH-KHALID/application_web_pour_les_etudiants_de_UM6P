# TP-6 : vote des événements (Vue 3 + Firebase)

## 1. Console Firebase
1. Créer un projet, puis ajouter une application Web.
2. Authentication : activer « E-mail / Mot de passe ».
3. Firestore Database : créer la base.
4. Copier `.env.example` en `.env` et y coller la configuration de l'application Web.

## 2. Ajouter un événement (collection `events`)
| Champ | Type |
|---|---|
| title, description, img | string |
| date, createdAt, updatedAt | timestamp |
| isFree | boolean |
| Price | number |
| yesVotes, noVotes | number (mettre 0) |

La collection `votes` est créée automatiquement au premier vote.

## 3. Lancer en local
    npm install
    npm run dev

## 4. Déployer
    npm install -g firebase-tools
    firebase login
    firebase use --add
    npm run build
    firebase deploy

## Domaine e-mail
`@um6p.ma` par défaut. Pour le changer, modifier `src/composables/useAuth.js` et `firestore.rules`.

## Pour tester voici le lien : 
    https://um6p-events-khalid-debbagh.web.app/
