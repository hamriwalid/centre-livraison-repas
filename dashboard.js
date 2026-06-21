# Centre de Livraison de Repas

Une application web complète pour digitaliser la gestion d'une équipe de préparation de commandes dans un centre de livraison de repas.

## Objectif

Centraliser :
- la gestion des **préparateurs** (CRUD)
- la gestion des **commandes** (statuts, affectation)
- le **contrôle qualité** (déclaration d'erreurs)
- le calcul automatique des **bonus** et **pénalités**

## Structure du projet

centre_livraison_repas/
├── index.html                  # Landing page + connexion
├── README.md
├── package.json
├── assets/
│   ├── css/
│   │   └── style.css           # Design global (SaaS Premium)
│   ├── js/                     # (librairies chargées via CDN dans le projet)
│   └── images/
├── pages/
│   ├── dashboard.html          # Vue d'ensemble
│   ├── preparateurs.html       # CRUD préparateurs
│   ├── commandes.html          # CRUD commandes + filtres
│   ├── controles.html          # Contrôle qualité
│   ├── bonus.html              # Bonus & pénalités
│   ├── statistiques.html       # Graphiques Chart.js
│   ├── profil.html             # Mon profil
│   └── parametres.html         # MDP + thème + reset
├── scripts/
│   ├── login.js
│   ├── connectedUser.js        # Injection sidebar/topbar
│   ├── storage.js              # DB (localStorage) + métier
│   ├── dashboard.js
│   ├── preparateurs.js
│   ├── commandes.js
│   ├── controles.js
│   ├── bonus.js
│   └── statistiques.js
└── data/
    └── db.json                 # Structure + échantillon documenté
```

---

## 🚀 Démarrage

Aucun build requis — c'est une application **HTML/CSS/JS.

### 1. Ouvrir directement
Double-cliquez sur `index.html` — ça fonctionne.

### 2. Avec un serveur local (recommandé)
```bash
# Option A : Python
python3 -m http.server 8080

# Option B : Node.js
npx serve .
# puis http://localhost:8080
```

##  Identifiants de test 
| Champ | Valeur |
|---|---|
| **Email** | `admin@gmail.com` |
| **Mot de passe** | `1234` |



## Base de données

Le fichier `data/db.json` décrit la **structure** attendue :

- `users` (1 administrateur)
- `preparateurs` (15 préparateurs)
- `commandes` (100 commandes générées dynamiquement)
- `controles` (30 contrôles qualité)

Au premier chargement, `scripts/storage.js` **génère automatiquement** un jeu de données réaliste et le stocke dans `localStorage` (clé `centre_livraison_db_v1`).

Vous pouvez **réinitialiser** la base à tout moment depuis la page `Paramètres`.
