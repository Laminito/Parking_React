# Application de Gestion de Parking

Une application moderne de gestion de parking construite avec React 18, TypeScript, Vite et Tailwind CSS.

## 🚀 Caractéristiques

- **Interface moderne et responsive** : Design contemporain avec mode sombre/clair
- **Tableau de bord en temps réel** : Visualisation instantanée de l'état du parking
- **Gestion des places** : Suivi des places disponibles et occupées
- **Animations fluides** : Interactions délicates avec Framer Motion et GSAP
- **Internationalisation** : Support multilingue (FR/EN) avec i18next
- **Gestion d'état performante** : Zustand pour un état global léger
- **Architecture moderne** : Components React typés avec TypeScript

## 🛠️ Stack Technique

### Framework Principal
- **React** 18.3.1 - Bibliothèque UI déclarative
- **TypeScript** 5.8.3 - JavaScript avec typage statique
- **Vite** 7.0.0 - Outil de build nouvelle génération
- **Tailwind CSS** 3.4.17 - Framework CSS atomique

### Routing et Gestion d'État
- **React Router DOM** 6.30.1 - Routing côté client
- **Zustand** 4.4.7 - Gestion d'état légère

### UI et Styling
- **Lucide React** - Bibliothèque d'icônes moderne
- **Headless UI** 1.7.18 - Composants UI non stylés
- **Framer Motion** 11.0.8 - Bibliothèque d'animations
- **GSAP** 3.13.0 - Animations professionnelles haute performance
- **clsx** 2.1.0 - Utilitaire pour classes conditionnelles

### 3D Graphics et Physique
- **Three.js** 0.179.1 - Bibliothèque 3D JavaScript
- **Cannon-es** - Moteur physique 3D TypeScript
- **Matter.js** 0.20.0 - Moteur physique 2D

### Internationalisation
- **i18next** 23.10.1 - Bibliothèque i18n
- **react-i18next** 14.1.0 - Intégration React
- **i18next-browser-languagedetector** 7.2.0 - Détection de langue

## 📁 Structure du Projet

```
parking_react/
├── index.html              # Template HTML principal
├── package.json            # Dépendances et scripts
├── vite.config.ts          # Configuration Vite
├── tsconfig.json           # Configuration TypeScript
├── tailwind.config.js      # Configuration Tailwind CSS
├── postcss.config.js       # Configuration PostCSS
├── yw_manifest.json        # Manifest du projet
└── src/
    ├── App.tsx             # Composant principal
    ├── main.tsx            # Point d'entrée
    ├── index.css           # Styles globaux
    ├── api/                # Code lié aux API
    ├── assets/             # Ressources statiques
    ├── components/         # Composants réutilisables
    │   ├── Button.tsx
    │   ├── Card.tsx
    │   └── index.ts
    ├── i18n/               # Configuration i18n
    │   └── config.ts
    ├── layouts/            # Composants de layout
    │   └── MainLayout.tsx
    ├── pages/              # Composants de pages
    │   └── Dashboard.tsx
    ├── store/              # Gestion d'état
    │   └── parkingStore.ts
    ├── styles/             # Fichiers de styles
    └── types/              # Définitions TypeScript
        └── index.ts
```

## 🚀 Démarrage Rapide

### Prérequis
- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
# Installer les dépendances
npm install
```

### Développement

```bash
# Lancer le serveur de développement
npm run dev
```

Le serveur de développement démarrera sur `http://localhost:5173`

### Build

```bash
# Créer un build de production
npm run build
```

Le build sera généré dans le dossier `dist/`

### Prévisualisation

```bash
# Prévisualiser le build de production
npm run preview
```

## 🎨 Fonctionnalités

### Tableau de Bord
- Vue d'ensemble en temps réel du parking
- Statistiques clés (places totales, occupées, taux d'occupation, revenus)
- Visualisation de l'état des places
- Animations interactives

### Mode Sombre/Clair
- Basculement entre thème clair et sombre
- Persistance des préférences utilisateur
- Transitions fluides

### Navigation
- Menu latéral responsive
- Navigation fluide entre les pages
- Design adaptatif mobile/desktop

## 🔧 Configuration

### Tailwind CSS
Le projet utilise une configuration Tailwind personnalisée avec :
- Palette de couleurs étendue (primary, secondary)
- Polices personnalisées (Inter, JetBrains Mono)
- Animations personnalisées

### TypeScript
Configuration stricte pour garantir la sécurité des types dans tout le projet.

### Vite
Configuration optimisée pour :
- Hot Module Replacement (HMR)
- Build optimisé
- Code splitting automatique

## 📝 Scripts Disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Crée un build de production
- `npm run preview` - Prévisualise le build de production
- `npm run lint` - Lance le linter ESLint

## 🌐 Support Navigateurs

- Chrome (dernière version)
- Firefox (dernière version)
- Safari (dernière version)
- Edge (dernière version)

## 📄 Licence

MIT

## 👥 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

---

Créé avec ❤️ en utilisant React, TypeScript, Vite et Tailwind CSS

