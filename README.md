# PolyEntraide

Plateforme où les étudiants créent et rejoignent des groupes de révision, planifient des séances et donnent leur avis.

Projet MERN (MongoDB, Express, React, Node.js), École Polytechnique de Sousse.

## Fonctionnalités

| Rôle | Actions |
|---|---|
| Visiteur | Consulter les groupes, les filtrer par matière, créer un compte |
| Membre | Créer, rejoindre ou quitter un groupe, gérer son profil, trouver un étudiant fort dans une matière, donner un avis |
| Créateur d'un groupe | Modifier ou supprimer son groupe, ajouter ou supprimer des séances |
| Admin | Gérer les utilisateurs, modérer les groupes, les séances et les avis |

## Organisation

```
client/     Front-end React (Vite, React Router, Redux Toolkit, Axios)
serveur/    API Express (routes, controllers, models, middlewares, utils)
rapport/    Rapport et captures d'écran
```

## Installation

Prérequis : Node.js 20.19 ou plus récent, et une base MongoDB (locale ou Atlas).

### 1. Serveur

```bash
cd serveur
npm install
```

Créer un fichier `.env` dans `serveur/` avec ces variables :

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/polyentraide
JWT_SECRET=une_longue_chaine_aleatoire
CORS_ORIGINS=http://localhost:5173
ADMIN_EMAIL=admin@polyentraide.tn
SEED_PASSWORD=un_mot_de_passe
```

Puis :

```bash
npm run seed   # facultatif : admin et données de démonstration, sur une base vide
npm run dev    # http://localhost:5000
```

### 2. Client

Dans un deuxième terminal :

```bash
cd client
npm install
npm run dev    # http://localhost:5173
```

Sans configuration, le client utilise l'API `http://localhost:5000/api`. Pour une autre adresse, définir la variable `VITE_API_URL`.

## Comptes de démonstration

Créés par `npm run seed`, avec le mot de passe `SEED_PASSWORD` du fichier `.env` :

- l'admin, avec l'email `ADMIN_EMAIL`
- `aya@polyentraide.tn`, `sami@polyentraide.tn`, `ines@polyentraide.tn` (membres)

## API

| Méthode | Route | Accès |
|---|---|---|
| POST | `/api/users/register`, `/api/users/login` | Public |
| PUT | `/api/users/update-password` | Connecté |
| GET | `/api/users` | Admin |
| PUT | `/api/users/:id/role` | Admin |
| DELETE | `/api/users/:id` | Admin |
| GET, POST | `/api/profils` | Connecté |
| GET, PUT, DELETE | `/api/profils/moi` | Connecté |
| GET | `/api/groupes`, `/api/groupes/:id` | Public |
| GET | `/api/groupes/mes-groupes` | Connecté |
| POST | `/api/groupes` | Connecté |
| PUT, DELETE | `/api/groupes/:id` | Créateur ou admin |
| POST | `/api/groupes/:id/rejoindre`, `/api/groupes/:id/quitter` | Connecté |
| GET | `/api/seances/groupe/:groupeId` | Public |
| POST | `/api/seances` | Créateur du groupe ou admin |
| PUT, DELETE | `/api/seances/:id` | Créateur du groupe ou admin |
| GET | `/api/avis/groupe/:groupeId` | Public |
| POST | `/api/avis` | Membre du groupe, sauf son créateur |
| PUT | `/api/avis/:id` | Auteur de l'avis |
| DELETE | `/api/avis/:id` | Auteur de l'avis ou admin |
