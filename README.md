# Croix-Rouge Camerounaise

Application web officielle de la Croix-Rouge Camerounaise.

## 🚀 Structure du projet

```
.
└── frontend/          # Application React + TypeScript + Vite
    ├── src/
    │   ├── components/       # Composants réutilisables
    │   ├── pages-publiques/  # Pages publiques
    │   ├── dashboard/        # Dashboards (admin, éditeur, support)
    │   ├── contexts/         # Contexts React (Auth)
    │   ├── hooks/            # Custom hooks
    │   ├── utils/            # Utilitaires et helpers
    │   └── types/            # Types TypeScript
    ├── public/
    └── package.json
```

## 🛠️ Technologies

- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool et dev server
- **Tailwind CSS** - Framework CSS
- **React Router** - Routing
- **Framer Motion** - Animations
- **Lucide React** - Icônes

## 📦 Installation

```bash
cd frontend
npm install
```

## 🚀 Développement

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 🏗️ Build

```bash
npm run build
```

## 📝 Déploiement sur Vercel

1. Connecter le repo GitHub à Vercel
2. Configuration :
   - **Framework Preset** : Vite
   - **Root Directory** : `frontend`
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`

## 👥 Rôles utilisateurs

- **Admin** : Accès complet au dashboard
- **Éditeur** : Gestion des articles
- **Support** : Gestion des demandes et témoignages

## 📄 Licence

© 2026 Croix-Rouge Camerounaise. Tous droits réservés.
