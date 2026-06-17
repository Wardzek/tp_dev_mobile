# Habit Tracker Mobile

Application mobile de suivi des habitudes développée avec Expo et React Native.

---

## 📱 Instructions de lancement

### Prérequis
- Node.js (v18+)
- npm ou yarn
- Expo CLI (optionnel, peut être exécuté via `npx`)

### Installation

```bash
# Cloner le projet et installer les dépendances
cd tp_dev_mobile
npm install
```

### Lancer le projet

```bash
# Lancer Expo et choisir la plateforme
npm start

# Ou lancer directement sur une plateforme spécifique :
npm run ios      # Sur iOS (macOS)
npm run android  # Sur Android (émulateur)
npm run web      # Sur navigateur
```

Après le lancement, scannez le QR code avec l'app **Expo Go** sur votre téléphone pour tester en direct.

---

## 🛠️ Choix techniques

### Stack technologique
- **React Native** : Framework pour développement mobile multiplateforme
- **Expo** : Plateforme de développement rapide basée sur React Native
- **TypeScript** : Typage statique pour une meilleure robustesse
- **React Navigation** : Navigation native avec Bottom Tabs et Native Stack
- **Supabase** : Backend open-source (authentification + base de données PostgreSQL)
- **Async Storage** : Stockage persistant local des données

### Architecture
- **Context API** : Gestion d'état global (authentification, thème)
- **Services** : Couche métier isolée pour les appels API et logique métier
- **Ecrans modulaires** : Structure par écrans pour meilleure maintenabilité
- **Types TypeScript** : Interfaces fortement typées pour fiabilité

### Fonctionnalités techniques
- ✅ Authentification Supabase (email/mot de passe)
- ✅ Synchronisation temps réel des données
- ✅ Stockage en cache local (Async Storage)
- ✅ Gestion du thème clair/sombre
- ✅ Support de la géolocalisation
- ✅ Interface responsive et safe area compatible

---

## ✨ Fonctionnalités implémentées

### Authentification
- ✅ Inscription avec email et mot de passe
- ✅ Connexion sécurisée
- ✅ Gestion de session utilisateur
- ✅ Déconnexion
- ✅ Persistance de session

### Gestion des habitudes
- ✅ Création d'habitudes avec titre et description
- ✅ Définition d'objectifs hebdomadaires
- ✅ Consultation de la liste des habitudes
- ✅ Affichage détaillé d'une habitude
- ✅ Modification des habitudes
- ✅ Suppression d'habitudes
- ✅ Synchronisation avec Supabase

### Localisation
- ✅ Récupération de la localisation géographique
- ✅ Stockage des coordonnées (latitude/longitude) pour chaque habitude
- ✅ Étiquette de lieu personnalisable

### Interface utilisateur
- ✅ Navigation par onglets (Bottom Navigation)
- ✅ Thème clair/sombre avec toggle
- ✅ Écran d'authentification
- ✅ Écran de liste d'habitudes
- ✅ Écran de formulaire pour créer/modifier
- ✅ Écran de détail d'habitude
- ✅ Écran de paramètres

### Stockage et cache
- ✅ Cache local des habitudes (Async Storage)
- ✅ Gestion optimiste des mises à jour
- ✅ Synchronisation offline-first

---

## 📂 Structure du projet

```
src/
├── contexts/          # Context API (Auth, Theme)
├── lib/              # Configuration (Supabase)
├── navigation/       # Navigation setup
├── screens/          # Écrans de l'application
├── services/         # Services métier (auth, habits, location)
├── storage/          # Cache local
└── types/            # Types TypeScript

supabase/
└── schema.sql        # Schéma de base de données

App.tsx              # Point d'entrée principal
```

---

## 🔗 Ressources

- [Documentation Expo](https://docs.expo.dev)
- [Documentation React Native](https://reactnative.dev)
- [Documentation Supabase](https://supabase.com/docs)
- [React Navigation](https://reactnavigation.org)
