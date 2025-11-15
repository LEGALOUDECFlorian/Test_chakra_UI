# Guide de mise en place : App de Réseau Social d'Événements
## Next.js 15 + Chakra UI v3

---

## 📋 Table des matières
1. [Installation et configuration initiale](#1-installation-et-configuration-initiale)
2. [Configuration de Chakra UI v3](#2-configuration-de-chakra-ui-v3)
3. [Structure du projet](#3-structure-du-projet)
4. [Page d'accueil avec liste d'événements](#4-page-daccueil)
5. [Page de détail d'événement](#5-page-de-détail)
6. [Prochaines étapes](#6-prochaines-étapes)

---

## 1. Installation et configuration initiale

### Étape 1.1 : Créer le projet Next.js

```bash
npx create-next-app@latest social-events-app
```

**Options recommandées :**
- ✅ TypeScript
- ✅ ESLint
- ✅ Tailwind CSS → **NON** (on utilisera Chakra UI)
- ✅ `src/` directory
- ✅ App Router
- ❌ Turbopack (optionnel)

### Étape 1.2 : Naviguer dans le projet

```bash
cd social-events-app
```

### Étape 1.3 : Installer Chakra UI v3

**IMPORTANT :** Chakra UI v3 utilise une nouvelle architecture avec des snippets.

```bash
npm install @chakra-ui/react@^3.0.0 @emotion/react @emotion/styled framer-motion
```

### Étape 1.4 : Installer les dépendances additionnelles

```bash
npm install @chakra-ui/icons
npm install react-icons
npm install date-fns
```

---

## 2. Configuration de Chakra UI v3

### Étape 2.1 : Créer le système de thème

Créer `src/theme/index.ts` :

```typescript
import { createSystem, defaultConfig } from "@chakra-ui/react"

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#e6f2ff" },
          100: { value: "#baddff" },
          200: { value: "#8dc8ff" },
          300: { value: "#5eb3ff" },
          400: { value: "#3da3ff" },
          500: { value: "#1a94ff" },
          600: { value: "#0080ff" },
          700: { value: "#0066cc" },
          800: { value: "#004d99" },
          900: { value: "#003366" },
        },
      },
    },
  },
})
```

### Étape 2.2 : Configurer le Provider

Créer `src/components/providers/chakra-provider.tsx` :

```typescript
"use client"

import { ChakraProvider } from "@chakra-ui/react"
import { system } from "@/theme"

export function Provider({ children }: { children: React.ReactNode }) {
  return <ChakraProvider value={system}>{children}</ChakraProvider>
}
```

### Étape 2.3 : Intégrer le Provider dans le layout

Modifier `src/app/layout.tsx` :

```typescript
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Provider } from "@/components/providers/chakra-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Social Events - Connectez-vous autour d'événements",
  description: "Créez votre profil, organisez des événements et rencontrez des personnes",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <Provider>{children}</Provider>
      </body>
    </html>
  )
}
```

---

## 3. Structure du projet

```
social-events-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── events/
│   │       └── [id]/
│   │           └── page.tsx
│   ├── components/
│   │   ├── providers/
│   │   │   └── chakra-provider.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   └── events/
│   │       ├── EventCard.tsx
│   │       └── EventsList.tsx
│   ├── types/
│   │   └── event.ts
│   ├── data/
│   │   └── mock-events.ts
│   └── theme/
│       └── index.ts
├── public/
└── package.json
```

---

## 4. Page d'accueil

### Étape 4.1 : Définir les types

Créer `src/types/event.ts` :

```typescript
export interface Event {
  id: string
  title: string
  description: string
  date: Date
  location: string
  category: string
  attendees: number
  maxAttendees: number
  imageUrl: string
  organizer: {
    id: string
    name: string
    avatar: string
  }
  tags: string[]
}
```

### Étape 4.2 : Créer des données de test

Créer `src/data/mock-events.ts` :

```typescript
import { Event } from "@/types/event"

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Concert de Jazz en plein air",
    description: "Soirée jazz dans le parc central avec des musiciens locaux talentueux.",
    date: new Date("2025-11-20T19:00:00"),
    location: "Parc Central, Paris",
    category: "Musique",
    attendees: 45,
    maxAttendees: 100,
    imageUrl: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=800",
    organizer: {
      id: "org1",
      name: "Marie Dubois",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    tags: ["jazz", "musique", "extérieur"],
  },
  {
    id: "2",
    title: "Atelier de Cuisine Italienne",
    description: "Apprenez à préparer des pâtes fraîches et tiramisu avec un chef professionnel.",
    date: new Date("2025-11-22T14:00:00"),
    location: "Espace Culinaire, Lyon",
    category: "Gastronomie",
    attendees: 12,
    maxAttendees: 15,
    imageUrl: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800",
    organizer: {
      id: "org2",
      name: "Pierre Martin",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    tags: ["cuisine", "italien", "atelier"],
  },
  {
    id: "3",
    title: "Randonnée en Montagne",
    description: "Découverte des sentiers alpins avec guide expérimenté. Niveau intermédiaire.",
    date: new Date("2025-11-25T08:00:00"),
    location: "Chamonix, France",
    category: "Sport",
    attendees: 8,
    maxAttendees: 20,
    imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800",
    organizer: {
      id: "org3",
      name: "Sophie Bernard",
      avatar: "https://i.pravatar.cc/150?img=20",
    },
    tags: ["randonnée", "montagne", "nature"],
  },
  {
    id: "4",
    title: "Soirée Jeux de Société",
    description: "Rencontrez de nouvelles personnes autour de jeux de plateau modernes.",
    date: new Date("2025-11-18T18:30:00"),
    location: "Café des Joueurs, Bordeaux",
    category: "Loisirs",
    attendees: 18,
    maxAttendees: 25,
    imageUrl: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=800",
    organizer: {
      id: "org4",
      name: "Lucas Petit",
      avatar: "https://i.pravatar.cc/150?img=33",
    },
    tags: ["jeux", "social", "indoor"],
  },
]
```

### Étape 4.3 : Créer le composant Navbar

Créer `src/components/layout/Navbar.tsx` :

```typescript
"use client"

import { Box, Container, Flex, Button, Heading } from "@chakra-ui/react"
import { FiCalendar, FiUser, FiPlusCircle } from "react-icons/fi"

export default function Navbar() {
  return (
    <Box bg="brand.600" color="white" py={4} boxShadow="md">
      <Container maxW="container.xl">
        <Flex justify="space-between" align="center">
          <Flex align="center" gap={2}>
            <FiCalendar size={28} />
            <Heading size="lg">Social Events</Heading>
          </Flex>
          
          <Flex gap={3}>
            <Button colorScheme="whiteAlpha" variant="ghost">
              <FiPlusCircle />
              Créer un événement
            </Button>
            <Button colorScheme="whiteAlpha" variant="ghost">
              <FiUser />
              Mon profil
            </Button>
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}
```

### Étape 4.4 : Créer le composant EventCard

Créer `src/components/events/EventCard.tsx` :

```typescript
"use client"

import { Event } from "@/types/event"
import { Box, Card, Image, Text, Badge, Flex, Button } from "@chakra-ui/react"
import { Avatar } from "@chakra-ui/react"
import { FiMapPin, FiCalendar } from "react-icons/fi"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import Link from "next/link"

interface EventCardProps {
  event: Event
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <Card.Root 
      overflow="hidden" 
      variant="outline" 
      _hover={{ shadow: "lg", transform: "translateY(-4px)" }} 
      transition="all 0.3s"
    >
      <Image
        src={event.imageUrl}
        alt={event.title}
        height="200px"
        objectFit="cover"
      />
      
      <Card.Body p={5}>
        <Flex justify="space-between" align="start" mb={3}>
          <Badge colorScheme="brand" fontSize="sm">
            {event.category}
          </Badge>
          <Text fontSize="sm" color="gray.500">
            {event.attendees}/{event.maxAttendees} participants
          </Text>
        </Flex>

        <Card.Title mb={2}>{event.title}</Card.Title>
        
        <Text 
          color="gray.600" 
          fontSize="sm" 
          lineClamp={2}
          mb={4}
        >
          {event.description}
        </Text>

        <Flex direction="column" gap={2} mb={4}>
          <Flex align="center" gap={2} color="gray.600" fontSize="sm">
            <FiCalendar />
            <Text>
              {format(event.date, "EEEE d MMMM yyyy 'à' HH:mm", { locale: fr })}
            </Text>
          </Flex>
          
          <Flex align="center" gap={2} color="gray.600" fontSize="sm">
            <FiMapPin />
            <Text>{event.location}</Text>
          </Flex>
        </Flex>

        <Flex justify="space-between" align="center" pt={4} borderTopWidth="1px">
          <Flex align="center" gap={2}>
            <Avatar.Root size="sm">
              <Avatar.Image src={event.organizer.avatar} alt={event.organizer.name} />
              <Avatar.Fallback>{event.organizer.name.charAt(0)}</Avatar.Fallback>
            </Avatar.Root>
            <Text fontSize="sm" fontWeight="medium">
              {event.organizer.name}
            </Text>
          </Flex>

          <Link href={`/events/${event.id}`}>
            <Button colorScheme="brand" size="sm">
              Voir détails
            </Button>
          </Link>
        </Flex>
      </Card.Body>
    </Card.Root>
  )
}
```

### Étape 4.5 : Créer la liste d'événements

Créer `src/components/events/EventsList.tsx` :

```typescript
"use client"

import { Event } from "@/types/event"
import { SimpleGrid } from "@chakra-ui/react"
import EventCard from "./EventCard"

interface EventsListProps {
  events: Event[]
}

export default function EventsList({ events }: EventsListProps) {
  return (
    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </SimpleGrid>
  )
}
```

### Étape 4.6 : Créer la page d'accueil

Modifier `src/app/page.tsx` :

```typescript
import { Container, Heading, Text, Box } from "@chakra-ui/react"
import Navbar from "@/components/layout/Navbar"
import EventsList from "@/components/events/EventsList"
import { mockEvents } from "@/data/mock-events"

export default function HomePage() {
  return (
    <>
      <Navbar />
      
      <Container maxW="container.xl" py={10}>
        <Box mb={8}>
          <Heading size="2xl" mb={3}>
            Découvrez les événements près de chez vous
          </Heading>
          <Text fontSize="lg" color="gray.600">
            Rejoignez des événements passionnants et rencontrez de nouvelles personnes
          </Text>
        </Box>

        <EventsList events={mockEvents} />
      </Container>
    </>
  )
}
```

---

## 5. Page de détail

### Étape 5.1 : Créer la page de détail d'événement

Créer `src/app/events/[id]/page.tsx` :

```typescript
import { Container, Heading, Text, Box, Image, Flex, Badge, Button, Grid, GridItem } from "@chakra-ui/react"
import { Avatar } from "@chakra-ui/react"
import { FiMapPin, FiCalendar, FiUsers, FiTag, FiArrowLeft } from "react-icons/fi"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { mockEvents } from "@/data/mock-events"
import Navbar from "@/components/layout/Navbar"
import Link from "next/link"
import { notFound } from "next/navigation"

interface EventDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params
  const event = mockEvents.find((e) => e.id === id)

  if (!event) {
    notFound()
  }

  const attendancePercentage = (event.attendees / event.maxAttendees) * 100
  const spotsLeft = event.maxAttendees - event.attendees

  return (
    <>
      <Navbar />
      
      <Container maxW="container.xl" py={8}>
        <Link href="/">
          <Button variant="ghost" mb={6}>
            <FiArrowLeft />
            Retour aux événements
          </Button>
        </Link>

        <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={8}>
          {/* Colonne principale */}
          <GridItem>
            <Image
              src={event.imageUrl}
              alt={event.title}
              borderRadius="lg"
              height="400px"
              width="100%"
              objectFit="cover"
              mb={6}
            />

            <Flex gap={3} mb={4}>
              <Badge colorScheme="brand" fontSize="md" px={3} py={1}>
                {event.category}
              </Badge>
              {event.tags.map((tag) => (
                <Badge key={tag} variant="outline" fontSize="sm" px={2} py={1}>
                  <Flex align="center" gap={1}>
                    <FiTag size={12} />
                    {tag}
                  </Flex>
                </Badge>
              ))}
            </Flex>

            <Heading size="2xl" mb={4}>
              {event.title}
            </Heading>

            <Text fontSize="lg" color="gray.700" lineHeight="tall" mb={6}>
              {event.description}
            </Text>

            <Box bg="gray.50" p={6} borderRadius="lg" mb={6}>
              <Heading size="md" mb={4}>
                Détails de l'événement
              </Heading>

              <Flex direction="column" gap={4}>
                <Flex align="center" gap={3}>
                  <Box bg="brand.100" p={2} borderRadius="md">
                    <FiCalendar size={20} color="#0080ff" />
                  </Box>
                  <Box>
                    <Text fontWeight="semibold">Date et heure</Text>
                    <Text color="gray.600">
                      {format(event.date, "EEEE d MMMM yyyy 'à' HH:mm", { locale: fr })}
                    </Text>
                  </Box>
                </Flex>

                <Flex align="center" gap={3}>
                  <Box bg="brand.100" p={2} borderRadius="md">
                    <FiMapPin size={20} color="#0080ff" />
                  </Box>
                  <Box>
                    <Text fontWeight="semibold">Lieu</Text>
                    <Text color="gray.600">{event.location}</Text>
                  </Box>
                </Flex>

                <Flex align="center" gap={3}>
                  <Box bg="brand.100" p={2} borderRadius="md">
                    <FiUsers size={20} color="#0080ff" />
                  </Box>
                  <Box flex={1}>
                    <Text fontWeight="semibold">Participants</Text>
                    <Text color="gray.600" mb={2}>
                      {event.attendees} / {event.maxAttendees} personnes inscrites
                    </Text>
                    <Box bg="gray.200" height="8px" borderRadius="full" overflow="hidden">
                      <Box
                        bg="brand.500"
                        height="100%"
                        width={`${attendancePercentage}%`}
                        transition="width 0.3s"
                      />
                    </Box>
                  </Box>
                </Flex>
              </Flex>
            </Box>

            <Box bg="blue.50" p={6} borderRadius="lg" borderLeft="4px solid" borderColor="brand.500">
              <Text fontSize="sm" color="gray.600" mb={2}>
                Organisé par
              </Text>
              <Flex align="center" gap={3}>
                <Avatar.Root size="lg">
                  <Avatar.Image src={event.organizer.avatar} alt={event.organizer.name} />
                  <Avatar.Fallback>{event.organizer.name.charAt(0)}</Avatar.Fallback>
                </Avatar.Root>
                <Box>
                  <Text fontWeight="bold" fontSize="lg">
                    {event.organizer.name}
                  </Text>
                  <Link href={`/profile/${event.organizer.id}`}>
                    <Text color="brand.600" fontSize="sm" _hover={{ textDecoration: "underline" }}>
                      Voir le profil
                    </Text>
                  </Link>
                </Box>
              </Flex>
            </Box>
          </GridItem>

          {/* Sidebar */}
          <GridItem>
            <Box position="sticky" top="20px">
              <Box bg="white" p={6} borderRadius="lg" borderWidth="1px" mb={4}>
                <Heading size="md" mb={4}>
                  Inscription
                </Heading>

                {spotsLeft > 0 ? (
                  <>
                    <Text color="green.600" fontWeight="semibold" mb={2}>
                      {spotsLeft} place{spotsLeft > 1 ? "s" : ""} restante{spotsLeft > 1 ? "s" : ""}
                    </Text>
                    <Text fontSize="sm" color="gray.600" mb={4}>
                      Réservez votre place dès maintenant
                    </Text>
                    <Button colorScheme="brand" size="lg" width="100%" mb={2}>
                      Participer à l'événement
                    </Button>
                    <Button variant="outline" width="100%">
                      Partager
                    </Button>
                  </>
                ) : (
                  <>
                    <Badge colorScheme="red" fontSize="md" px={3} py={1} mb={4}>
                      Complet
                    </Badge>
                    <Text fontSize="sm" color="gray.600" mb={4}>
                      Cet événement est complet
                    </Text>
                    <Button variant="outline" width="100%" disabled>
                      Liste d'attente
                    </Button>
                  </>
                )}
              </Box>

              <Box bg="gray.50" p={6} borderRadius="lg">
                <Heading size="sm" mb={3}>
                  Événements similaires
                </Heading>
                <Text fontSize="sm" color="gray.600">
                  Découvrez d'autres événements qui pourraient vous intéresser
                </Text>
              </Box>
            </Box>
          </GridItem>
        </Grid>
      </Container>
    </>
  )
}
```

---

## 6. Prochaines étapes

### 6.1 : Fonctionnalités à implémenter

1. **Authentification utilisateur**
   - NextAuth.js ou Clerk
   - Profils utilisateurs

2. **Backend API**
   - Base de données (Prisma + PostgreSQL)
   - Routes API Next.js
   - Mutations pour créer/modifier événements

3. **Fonctionnalités sociales**
   - Système de commentaires
   - Messagerie entre utilisateurs
   - Notifications

4. **Améliorations UX**
   - Filtres et recherche d'événements
   - Carte interactive
   - Système de favoris

### 6.2 : Commandes utiles

```bash
# Démarrer en développement
npm run dev

# Build de production
npm run build

# Démarrer en production
npm start

# Linter
npm run lint
```

### 6.3 : Ressources

- [Documentation Next.js 15](https://nextjs.org/docs)
- [Documentation Chakra UI v3](https://www.chakra-ui.com/docs)
- [Documentation TypeScript](https://www.typescriptlang.org/docs)

---

## ✅ Checklist de vérification

- [ ] Next.js 15 installé avec App Router
- [ ] Chakra UI v3 configuré avec le système de thème
- [ ] TypeScript configuré
- [ ] Structure de dossiers organisée
- [ ] Page d'accueil avec liste d'événements fonctionnelle
- [ ] Page de détail d'événement avec routing dynamique
- [ ] Composants réutilisables créés
- [ ] Design responsive (mobile, tablette, desktop)
- [ ] Types TypeScript définis

---

**Note importante :** Ce guide utilise les versions les plus récentes et à jour :
- **Next.js 15** (avec App Router)
- **Chakra UI v3** (nouvelle architecture)
- **React 18+**
- **TypeScript 5+**

Toutes les méthodes et composants utilisés sont compatibles avec ces versions.
