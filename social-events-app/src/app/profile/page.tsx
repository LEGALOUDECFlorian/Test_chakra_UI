"use client"

import { 
  Container, 
  Box, 
  Heading, 
  Text, 
  Flex, 
  Button,
  Input,
  Tabs,
  Grid,
  GridItem,
  Badge,
} from "@chakra-ui/react"
import { Avatar } from "@chakra-ui/react"
import { Switch } from "@chakra-ui/react"
import { Field } from "@chakra-ui/react"
import { FiUser, FiCalendar, FiHeart, FiSettings, FiEdit2, FiMail, FiMapPin } from "react-icons/fi"
import Navbar from "@/components/layout/Navbar"
import EventCard from "@/components/events/EventCard"
import { mockEvents } from "@/data/mock-events"

export default function ProfilePage() {
  // Simuler des données utilisateur
  const user = {
    name: "Sophie Martin",
    email: "sophie.martin@example.com",
    avatar: "https://i.pravatar.cc/150?img=47",
    location: "Paris, France",
    bio: "Passionnée de musique et de rencontres authentiques. J'adore organiser des événements conviviaux !",
    joinDate: "Janvier 2024",
    stats: {
      eventsCreated: 8,
      eventsAttended: 24,
      favorites: 12,
    }
  }

  // Filtrer les événements de l'utilisateur (exemple)
  const myEvents = mockEvents.slice(0, 2)
  const favoriteEvents = mockEvents.slice(2, 4)

  return (
    <Box bg="background.primary" minH="100vh">
      <Navbar />

      <Container maxW="container.xl" py={{ base: 4, md: 10 }} px={{ base: 2, md: 4 }}>
        {/* Header du profil */}
        <Box 
          bg="white" 
          borderRadius={{ base: 0, md: "xl" }}
          p={{ base: 6, md: 8 }}
          mb={{ base: 4, md: 8 }}
          boxShadow="md"
          borderWidth={{ base: 0, md: "1px" }}
          borderColor="gray.200"
        >
          <Flex 
            direction={{ base: "column", md: "row" }} 
            align={{ base: "center", md: "start" }}
            gap={6}
          >
            <Avatar.Root size="2xl">
              <Avatar.Image src={user.avatar} alt={user.name} />
              <Avatar.Fallback bg="brand.100" color="brand.700">
                {user.name.charAt(0)}
              </Avatar.Fallback>
            </Avatar.Root>

            <Box flex={1} textAlign={{ base: "center", md: "left" }}>
              <Flex 
                align="center" 
                gap={3} 
                justify={{ base: "center", md: "start" }}
                mb={2}
                flexWrap="wrap"
              >
                <Heading size="xl">{user.name}</Heading>
                <Badge colorPalette="brand" fontSize="sm" px={3} py={1} borderRadius="full">
                  Membre actif
                </Badge>
              </Flex>

              <Flex 
                direction="column"
                gap={2}
                color="gray.600" 
                fontSize="sm"
                mb={3}
                align={{ base: "center", md: "start" }}
              >
                <Flex align="center" gap={1}>
                  <FiMail size={16} />
                  <Text>{user.email}</Text>
                </Flex>
                <Flex align="center" gap={1}>
                  <FiMapPin size={16} />
                  <Text>{user.location}</Text>
                </Flex>
              </Flex>

              <Text color="gray.700" mb={4}>
                {user.bio}
              </Text>

              <Flex gap={6} justify={{ base: "center", md: "start" }} flexWrap="wrap">
                <Box textAlign="center">
                  <Text fontSize="2xl" fontWeight="bold" color="brand.600">
                    {user.stats.eventsCreated}
                  </Text>
                  <Text fontSize="sm" color="gray.600">Événements créés</Text>
                </Box>
                <Box textAlign="center">
                  <Text fontSize="2xl" fontWeight="bold" color="secondary.600">
                    {user.stats.eventsAttended}
                  </Text>
                  <Text fontSize="sm" color="gray.600">Participations</Text>
                </Box>
                <Box textAlign="center">
                  <Text fontSize="2xl" fontWeight="bold" color="accent.600">
                    {user.stats.favorites}
                  </Text>
                  <Text fontSize="sm" color="gray.600">Favoris</Text>
                </Box>
              </Flex>
            </Box>

            <Button 
              colorScheme="brand" 
              size="lg"
              alignSelf={{ base: "stretch", md: "start" }}
            >
              <FiEdit2 />
              Modifier le profil
            </Button>
          </Flex>
        </Box>

        {/* Onglets style navigateur */}
        <Box mx={{ base: 0, md: 0 }}>
          <Tabs.Root defaultValue="info">
            {/* Barre d'onglets style Chrome */}
            <Box 
              bg="gray.200" 
              pt={3}
              borderTopRadius={{ base: 0, md: "xl" }}
            >
              <Box
                overflowX="auto"
                overflowY="hidden"
                css={{
                  '&::-webkit-scrollbar': {
                    height: '4px',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    background: '#CBD5E0',
                    borderRadius: '4px',
                  },
                }}
              >
                <Tabs.List 
                  gap={2}
                  borderBottom="none"
                  pb={0}
                  display="flex"
                  flexWrap="nowrap"
                  px={3}
                >
                  <Tabs.Trigger 
                    value="info"
                    px={4}
                    py={3}
                    bg="gray.300"
                    color="gray.600"
                    borderTopRadius="lg"
                    fontSize="sm"
                    fontWeight="medium"
                    whiteSpace="nowrap"
                    flexShrink={0}
                    _selected={{
                      bg: "white",
                      color: "brand.600",
                      fontWeight: "bold",
                      boxShadow: "sm",
                      position: "relative",
                      _after: {
                        content: '""',
                        position: "absolute",
                        bottom: "-1px",
                        left: 0,
                        right: 0,
                        height: "2px",
                        bg: "white"
                      }
                    }}
                    _hover={{
                      bg: "gray.100"
                    }}
                    transition="all 0.2s"
                  >
                    <Flex align="center" gap={2}>
                      <FiUser size={18} />
                      <Text>Info</Text>
                    </Flex>
                  </Tabs.Trigger>

                  <Tabs.Trigger 
                    value="events"
                    px={4}
                    py={3}
                    bg="gray.300"
                    color="gray.600"
                    borderTopRadius="lg"
                    fontSize="sm"
                    fontWeight="medium"
                    whiteSpace="nowrap"
                    flexShrink={0}
                    _selected={{
                      bg: "white",
                      color: "secondary.600",
                      fontWeight: "bold",
                      boxShadow: "sm",
                      position: "relative",
                      _after: {
                        content: '""',
                        position: "absolute",
                        bottom: "-1px",
                        left: 0,
                        right: 0,
                        height: "2px",
                        bg: "white"
                      }
                    }}
                    _hover={{
                      bg: "gray.100"
                    }}
                    transition="all 0.2s"
                  >
                    <Flex align="center" gap={2}>
                      <FiCalendar size={18} />
                      <Text>Événements</Text>
                    </Flex>
                  </Tabs.Trigger>

                  <Tabs.Trigger 
                    value="favorites"
                    px={4}
                    py={3}
                    bg="gray.300"
                    color="gray.600"
                    borderTopRadius="lg"
                    fontSize="sm"
                    fontWeight="medium"
                    whiteSpace="nowrap"
                    flexShrink={0}
                    _selected={{
                      bg: "white",
                      color: "accent.600",
                      fontWeight: "bold",
                      boxShadow: "sm",
                      position: "relative",
                      _after: {
                        content: '""',
                        position: "absolute",
                        bottom: "-1px",
                        left: 0,
                        right: 0,
                        height: "2px",
                        bg: "white"
                      }
                    }}
                    _hover={{
                      bg: "gray.100"
                    }}
                    transition="all 0.2s"
                  >
                    <Flex align="center" gap={2}>
                      <FiHeart size={18} />
                      <Text>Favoris</Text>
                    </Flex>
                  </Tabs.Trigger>

                  <Tabs.Trigger 
                    value="settings"
                    px={4}
                    py={3}
                    bg="gray.300"
                    color="gray.600"
                    borderTopRadius="lg"
                    fontSize="sm"
                    fontWeight="medium"
                    whiteSpace="nowrap"
                    flexShrink={0}
                    _selected={{
                      bg: "white",
                      color: "sage.600",
                      fontWeight: "bold",
                      boxShadow: "sm",
                      position: "relative",
                      _after: {
                        content: '""',
                        position: "absolute",
                        bottom: "-1px",
                        left: 0,
                        right: 0,
                        height: "2px",
                        bg: "white"
                      }
                    }}
                    _hover={{
                      bg: "gray.100"
                    }}
                    transition="all 0.2s"
                  >
                    <Flex align="center" gap={2}>
                      <FiSettings size={18} />
                      <Text>Paramètres</Text>
                    </Flex>
                  </Tabs.Trigger>
                </Tabs.List>
              </Box>
            </Box>

            {/* Zone de contenu */}
            <Box 
              bg="white" 
              p={{ base: 4, md: 8 }}
              borderRadius={{ base: 0, md: "xl" }}
              borderTopRadius={0}
              boxShadow="lg"
              minH="500px"
            >
              {/* Contenu : Informations */}
              <Tabs.Content value="info">
                <Heading size={{ base: "md", md: "lg" }} mb={6} color="gray.800">
                  Informations personnelles
                </Heading>

                <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6}>
                  <GridItem>
                    <Field.Root>
                      <Field.Label fontWeight="semibold">Nom complet</Field.Label>
                      <Input 
                        defaultValue={user.name} 
                        size="lg"
                        borderColor="gray.300"
                      />
                    </Field.Root>
                  </GridItem>

                  <GridItem>
                    <Field.Root>
                      <Field.Label fontWeight="semibold">Email</Field.Label>
                      <Input 
                        defaultValue={user.email} 
                        type="email" 
                        size="lg"
                        borderColor="gray.300"
                      />
                    </Field.Root>
                  </GridItem>

                  <GridItem>
                    <Field.Root>
                      <Field.Label fontWeight="semibold">Téléphone</Field.Label>
                      <Input 
                        placeholder="+33 6 12 34 56 78" 
                        size="lg"
                        borderColor="gray.300"
                      />
                    </Field.Root>
                  </GridItem>

                  <GridItem>
                    <Field.Root>
                      <Field.Label fontWeight="semibold">Localisation</Field.Label>
                      <Input 
                        defaultValue={user.location} 
                        size="lg"
                        borderColor="gray.300"
                      />
                    </Field.Root>
                  </GridItem>

                  <GridItem colSpan={{ base: 1, md: 2 }}>
                    <Field.Root>
                      <Field.Label fontWeight="semibold">Biographie</Field.Label>
                      <Input 
                        defaultValue={user.bio}
                        size="lg"
                        borderColor="gray.300"
                      />
                    </Field.Root>
                  </GridItem>
                </Grid>

                <Flex justify="end" mt={6} gap={3} flexDirection={{ base: "column", sm: "row" }}>
                  <Button variant="outline" size="lg" width={{ base: "full", sm: "auto" }}>
                    Annuler
                  </Button>
                  <Button colorScheme="brand" size="lg" width={{ base: "full", sm: "auto" }}>
                    Enregistrer
                  </Button>
                </Flex>
              </Tabs.Content>

              {/* Contenu : Mes événements */}
              <Tabs.Content value="events">
                <Flex justify="space-between" align="start" mb={6} flexDirection={{ base: "column", sm: "row" }} gap={4}>
                  <Heading size={{ base: "md", md: "lg" }} color="gray.800">
                    Mes événements
                  </Heading>
                  <Button colorScheme="accent" size="lg" width={{ base: "full", sm: "auto" }}>
                    <FiCalendar />
                    Créer
                  </Button>
                </Flex>

                {myEvents.length > 0 ? (
                  <Grid 
                    templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} 
                    gap={6}
                  >
                    {myEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </Grid>
                ) : (
                  <Box 
                    bg="gray.50" 
                    p={{ base: 8, md: 12 }}
                    borderRadius="xl" 
                    textAlign="center"
                    borderWidth="2px"
                    borderStyle="dashed"
                    borderColor="gray.300"
                  >
                    <FiCalendar size={48} style={{ margin: "0 auto 16px" }} color="#CBD5E0" />
                    <Heading size="md" mb={2} color="gray.600">
                      Aucun événement
                    </Heading>
                    <Text color="gray.500" mb={4} fontSize="sm">
                      Créez votre premier événement
                    </Text>
                    <Button colorScheme="brand" size="lg" width={{ base: "full", sm: "auto" }}>
                      Créer un événement
                    </Button>
                  </Box>
                )}
              </Tabs.Content>

              {/* Contenu : Favoris */}
              <Tabs.Content value="favorites">
                <Heading size={{ base: "md", md: "lg" }} mb={6} color="gray.800">
                  Favoris
                </Heading>

                {favoriteEvents.length > 0 ? (
                  <Grid 
                    templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} 
                    gap={6}
                  >
                    {favoriteEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </Grid>
                ) : (
                  <Box 
                    bg="gray.50" 
                    p={{ base: 8, md: 12 }}
                    borderRadius="xl" 
                    textAlign="center"
                    borderWidth="2px"
                    borderStyle="dashed"
                    borderColor="gray.300"
                  >
                    <FiHeart size={48} style={{ margin: "0 auto 16px" }} color="#CBD5E0" />
                    <Heading size="md" mb={2} color="gray.600">
                      Aucun favori
                    </Heading>
                    <Text color="gray.500" fontSize="sm">
                      Vos favoris apparaîtront ici
                    </Text>
                  </Box>
                )}
              </Tabs.Content>

              {/* Contenu : Paramètres */}
              <Tabs.Content value="settings">
                <Heading size={{ base: "md", md: "lg" }} mb={6} color="gray.800">
                  Paramètres du compte
                </Heading>

                <Flex direction="column" gap={6}>
                  {/* Notifications */}
                  <Box>
                    <Heading size="md" mb={4} color="gray.700">
                      Notifications
                    </Heading>
                    
                    <Flex justify="space-between" align="start" py={3} borderBottomWidth="1px" gap={4}>
                      <Box flex={1}>
                        <Text fontWeight="semibold" fontSize="sm">Nouveaux événements</Text>
                        <Text fontSize="xs" color="gray.600">
                          Notifications événements
                        </Text>
                      </Box>
                      <Switch.Root colorPalette="brand" defaultChecked size="md">
                        <Switch.Thumb />
                      </Switch.Root>
                    </Flex>

                    <Flex justify="space-between" align="start" py={3} borderBottomWidth="1px" gap={4}>
                      <Box flex={1}>
                        <Text fontWeight="semibold" fontSize="sm">Messages</Text>
                        <Text fontSize="xs" color="gray.600">
                          Notifications messages
                        </Text>
                      </Box>
                      <Switch.Root colorPalette="brand" defaultChecked size="md">
                        <Switch.Thumb />
                      </Switch.Root>
                    </Flex>

                    <Flex justify="space-between" align="start" py={3} borderBottomWidth="1px" gap={4}>
                      <Box flex={1}>
                        <Text fontWeight="semibold" fontSize="sm">Rappels</Text>
                        <Text fontSize="xs" color="gray.600">
                          Rappels avant événements
                        </Text>
                      </Box>
                      <Switch.Root colorPalette="brand" defaultChecked size="md">
                        <Switch.Thumb />
                      </Switch.Root>
                    </Flex>

                    <Flex justify="space-between" align="start" py={3} gap={4}>
                      <Box flex={1}>
                        <Text fontWeight="semibold" fontSize="sm">Newsletter</Text>
                        <Text fontSize="xs" color="gray.600">
                          Actualités
                        </Text>
                      </Box>
                      <Switch.Root colorPalette="brand" size="md">
                        <Switch.Thumb />
                      </Switch.Root>
                    </Flex>
                  </Box>

                  {/* Confidentialité */}
                  <Box pt={4}>
                    <Heading size="md" mb={4} color="gray.700">
                      Confidentialité
                    </Heading>
                    
                    <Flex justify="space-between" align="start" py={3} borderBottomWidth="1px" gap={4}>
                      <Box flex={1}>
                        <Text fontWeight="semibold" fontSize="sm">Profil public</Text>
                        <Text fontSize="xs" color="gray.600">
                          Visible par tous
                        </Text>
                      </Box>
                      <Switch.Root colorPalette="brand" defaultChecked size="md">
                        <Switch.Thumb />
                      </Switch.Root>
                    </Flex>

                    <Flex justify="space-between" align="start" py={3} gap={4}>
                      <Box flex={1}>
                        <Text fontWeight="semibold" fontSize="sm">Afficher événements</Text>
                        <Text fontSize="xs" color="gray.600">
                          Montrer participations
                        </Text>
                      </Box>
                      <Switch.Root colorPalette="brand" defaultChecked size="md">
                        <Switch.Thumb />
                      </Switch.Root>
                    </Flex>
                  </Box>

                  {/* Sécurité */}
                  <Box pt={4}>
                    <Heading size="md" mb={4} color="gray.700">
                      Sécurité
                    </Heading>
                    
                    <Button variant="outline" size="lg" mb={3} width="full">
                      Changer mot de passe
                    </Button>
                    
                    <Button variant="outline" colorScheme="red" size="lg" width="full">
                      Supprimer compte
                    </Button>
                  </Box>
                </Flex>
              </Tabs.Content>
            </Box>
          </Tabs.Root>
        </Box>
      </Container>
    </Box>
  )
}