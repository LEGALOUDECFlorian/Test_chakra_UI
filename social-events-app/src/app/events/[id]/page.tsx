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