# 🎉 TEST_CHAKRA_UI

## 🚀 Démarrage rapide

```bash
# Installer les dépendances
npm install

# Lancer le projet
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## 📁 Arborescence

```
social-events-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Layout principal
│   │   ├── page.tsx                # Page d'accueil
│   │   └── events/[id]/page.tsx    # Détail événement
│   │
│   ├── components/
│   │   ├── providers/
│   │   │   └── chakra-provider.tsx # Provider Chakra UI
│   │   ├── layout/
│   │   │   └── Navbar.tsx          # Barre de navigation
│   │   └── events/
│   │       ├── EventCard.tsx       # Card événement
│   │       └── EventsList.tsx      # Liste des événements
│   │
│   ├── types/
│   │   └── event.ts                # Types TypeScript
│   │
│   ├── data/
│   │   └── mock-events.ts          # Données de test
│   │
│   └── theme/
│       └── index.ts                # Thème Chakra UI
│
└── package.json
```

## 🛠️ Technologies

- **Next.js 15** - App Router
- **Chakra UI v3** - Composants UI
- **TypeScript** - Typage
- **date-fns** - Dates en français

## 🎨 Composants Chakra UI utilisés

### Layout
- `Box` - Conteneur
- `Container` - Conteneur responsive
- `Flex` - Flexbox
- `Grid`, `GridItem` - Grille

### Composants
- `Card.Root`, `Card.Body`, `Card.Title` - Cartes
- `Button` - Boutons
- `Badge` - Badges
- `Avatar.Root`, `Avatar.Image`, `Avatar.Fallback` - Avatars
- `Image` - Images
- `Text` - Texte
- `Heading` - Titres

### Spécificités Chakra v3
```tsx
// Avatar
<Avatar.Root size="sm">
  <Avatar.Image src="..." />
  <Avatar.Fallback>A</Avatar.Fallback>
</Avatar.Root>

// Card
<Card.Root>
  <Card.Body>
    <Card.Title>Titre</Card.Title>
  </Card.Body>
</Card.Root>

// Text multiligne
<Text lineClamp={2}>...</Text>

// Button avec icône
<Button>
  <FiIcon />
  Texte
</Button>
```

## 📦 Scripts

```bash
npm run dev      # Développement
npm run build    # Build production
npm start        # Démarrer production
npm run lint     # Vérifier le code
```