# KingBurger – Back-end

API de KingBurger, une borne de commande de burgers réalisée avec la stack MERN (MongoDB, Express, React, Node.js).

> Projet de formation. L'enseigne et les produits sont fictifs, les illustrations sont originales et le paiement fonctionne en mode test.

## 🌐 Le projet en ligne

| Application | Lien | Code |
|---|---|---|
| Borne client | https://king-burger-client.netlify.app | [king-burger-client](https://github.com/Mohnolog/king-burger-client) |
| Administration | https://king-burger-admin.netlify.app | [king-burger-admin](https://github.com/Mohnolog/king-burger-admin) |
| API | https://king-burger-back-end.onrender.com/api/products | ce dépôt |

L'API est hébergée sur l'offre gratuite de Render : après une période d'inactivité, la première requête peut prendre environ une minute.

## ✨ Fonctionnalités

- Produits et catégories : consultation publique, gestion réservée à l'administrateur
- Commandes : création avec numéro de ticket, suivi du statut, suppression
- Paiement par carte avec Stripe
- Comptes utilisateurs avec trois rôles : `User`, `Admin` et `Demo` (lecture seule)
- Envoi des images vers Cloudinary

## 🛠️ Technologies

Node.js, Express, MongoDB avec Mongoose, Stripe, Cloudinary.

## 🚀 Démarrage en local

Prérequis : Node.js 20, une base MongoDB, un compte Cloudinary et un compte Stripe en mode test.

```bash
git clone https://github.com/Mohnolog/king-burger-back-end.git
cd king-burger-back-end
npm install
```

Créer un fichier `.env` à la racine :

```env
MONGODB_URI=mongodb+srv://utilisateur:mot_de_passe@cluster/nom_de_la_base
CLOUDINARY_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
STRIPE_SECRET_KEY=sk_test_...
ADMIN_SECRET_KEY=
PORT=3000
```

| Variable | Rôle |
|---|---|
| `MONGODB_URI` | Adresse de connexion à la base |
| `CLOUDINARY_*` | Stockage des images |
| `STRIPE_SECRET_KEY` | Clé secrète Stripe, en mode test |
| `ADMIN_SECRET_KEY` | Clé demandée pour créer un compte `Admin` |
| `PORT` | Port du serveur (3000 par défaut) |
| `FRONTEND_CLIENT_URL`, `FRONTEND_ADMIN_URL` | Facultatif : autres adresses autorisées par CORS |

Lancer le serveur :

```bash
npx nodemon index.js
```

Nodemon redémarre le serveur à chaque modification du code. L'API répond sur http://localhost:3000. Les catégories par défaut sont créées au premier démarrage.

### Lancer le projet complet

Dans trois terminaux, en partant du dossier qui contient les trois projets :

| Terminal | Commandes | Adresse |
|---|---|---|
| 1. Back-end | `cd back-end` puis `npx nodemon index.js` | http://localhost:3000 |
| 2. Borne client | `cd client` puis `yarn dev` | http://localhost:5173 |
| 3. Administration | `cd admin` puis `yarn dev` | http://localhost:5174 |

Les noms de dossiers sont à adapter s'ils ont été clonés sous un autre nom. Lancer la borne client avant l'administration, pour obtenir ces ports.

### Commandes utiles

| Commande | Effet |
|---|---|
| `npx nodemon index.js` | Démarre le serveur en développement, avec redémarrage automatique |
| `npm start` | Démarre le serveur sans redémarrage automatique (production) |
| `npm run seed` | Installe les 19 produits de départ. ⚠️ Supprime d'abord tous les produits existants |
| `node tools/resetPassword.js email@exemple.fr` | Change le mot de passe d'un compte |

## 📡 Routes de l'API

Les routes « Admin » attendent l'en-tête `Authorization: Bearer <token>`. Le compte `Demo` peut seulement y faire des lectures (`GET`).

| Méthode | Route | Accès | Description |
|---|---|---|---|
| GET | `/api/products` | Public | Liste des produits |
| POST | `/api/products/add` | Admin | Ajouter un produit, avec image |
| DELETE | `/api/products/:id` | Admin | Supprimer un produit |
| GET | `/api/categories` | Public | Liste des catégories |
| POST | `/api/categories` | Admin | Créer une catégorie |
| PUT | `/api/categories/:id` | Admin | Renommer une catégorie |
| DELETE | `/api/categories/:id` | Admin | Supprimer une catégorie vide |
| POST | `/api/orders` | Public | Enregistrer une commande |
| GET | `/api/orders` | Admin | Liste des commandes |
| POST | `/api/orders/status` | Admin | Changer le statut d'une commande |
| DELETE | `/api/orders/:id` | Admin | Supprimer une commande |
| POST | `/api/payment/payment` | Public | Préparer un paiement Stripe |
| POST | `/api/user/signup` | Public | Créer un compte |
| POST | `/api/user/login` | Public | Se connecter |
| POST | `/api/user/logout` | Public | Se déconnecter |
| POST | `/api/user/upload-avatar` | Connecté | Changer sa photo de profil |
| DELETE | `/api/user/remove-avatar` | Connecté | Supprimer sa photo de profil |

Statuts d'une commande : `en préparation`, `prête`, `récupérée`.

## 📁 Structure

```text
back-end
├─ docs            Schéma d'architecture
├─ illustrations   Images originales des produits (SVG)
├─ middlewares     Contrôle des droits d'accès
├─ models          Category, Food, Order, User
├─ routes          category, food, order, payment, user
├─ tools           Catégories par défaut, images, mots de passe
├─ index.js        Point d'entrée du serveur
└─ seed.js         Produits de départ
```

![Architecture du back-end](./docs/schema-architecture-backend.png)
