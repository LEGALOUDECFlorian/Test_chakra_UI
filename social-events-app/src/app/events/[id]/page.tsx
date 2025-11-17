import { Container, Heading, Text, Box, Image, Flex, Badge, Button, Grid, GridItem } from "@chakra-ui/react"
import { Avatar } from "@chakra-ui/react"
import { FiMapPin, FiCalendar, FiUsers, FiTag, FiArrowLeft } from "react-icons/fi"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { mockEvents } from "@/data/mock-events"
import Navbar from "@/components/layout/Navbar"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getCategoryColor } from "@/theme/index"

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
  const bgColor = getCategoryColor(event.category)  

  return (
    <Box bg="background.primary" minH="100vh">
      <Navbar />
      
      <Container maxW="container.xl" py={8}>
        <Link href="/">
          <Button 
            variant="ghost" 
            mb={6}
            color="brand.600"
            _hover={{ bg: "brand.50" }}
          >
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
              borderRadius="xl"
              height="400px"
              width="100%"
              objectFit="cover"
              mb={6}
              boxShadow="lg"
            />

            <Flex gap={3} mb={4} flexWrap="wrap">
              <Badge 
                bg={bgColor}        
                color="white"         
                fontSize="md" 
                px={4} 
                py={2}
                borderRadius="full"
                fontWeight="semibold"  
              >
                {event.category}
              </Badge>
              {event.tags.map((tag) => (
                <Badge 
                  key={tag} 
                  variant="outline" 
                  fontSize="sm" 
                  px={3} 
                  py={1}
                  borderRadius="full"
                  borderColor={bgColor}   
                  color={bgColor}         
                >
                  <Flex align="center" gap={1}>
                    <FiTag size={12} />
                    {tag}
                  </Flex>
                </Badge>
              ))}
            </Flex>

            <Heading size="2xl" mb={4} color="gray.800">
              {event.title}
            </Heading>

            <Text fontSize="lg" color="gray.700" lineHeight="tall" mb={6}>
              {event.description}
            </Text>

            <Box 
              bg="white" 
              p={6} 
              borderRadius="xl" 
              mb={6}
              borderWidth="1px"
              borderColor="gray.200"
              boxShadow="sm"
            >
              <Heading size="md" mb={4} color="gray.800">
                Détails de l'événement
              </Heading>

              <Flex direction="column" gap={4}>
                <Flex align="center" gap={3}>
                  <Box 
                    bg={`${bgColor}20`}  
                    p={3} 
                    borderRadius="lg"
                  >
                    <FiCalendar size={20} color={bgColor} /> 
                  </Box>
                  <Box>
                    <Text fontWeight="semibold" color="gray.800">Date et heure</Text>
                    <Text color="gray.600">
                      {format(event.date, "EEEE d MMMM yyyy 'à' HH:mm", { locale: fr })}
                    </Text>
                  </Box>
                </Flex>

                <Flex align="center" gap={3}>
                  <Box 
                    bg={`${bgColor}20`} 
                    p={3} 
                    borderRadius="lg"
                  >
                    <FiMapPin size={20} color={bgColor} /> 
                  </Box>
                  <Box>
                    <Text fontWeight="semibold" color="gray.800">Lieu</Text>
                    <Text color="gray.600">{event.location}</Text>
                  </Box>
                </Flex>

                <Flex align="center" gap={3}>
                  <Box 
                    bg={`${bgColor}20`} 
                    p={3} 
                    borderRadius="lg"
                  >
                    <FiUsers size={20} color={bgColor} />
                  </Box>
                  <Box flex={1}>
                    <Text fontWeight="semibold" color="gray.800">Participants</Text>
                    <Text color="gray.600" mb={2}>
                      {event.attendees} / {event.maxAttendees} personnes inscrites
                    </Text>
                    <Box bg="gray.200" height="8px" borderRadius="full" overflow="hidden">
                      <Box
                        bg={bgColor}  
                        height="100%"
                        width={`${attendancePercentage}%`}
                        transition="width 0.3s"
                      />
                    </Box>
                  </Box>
                </Flex>
              </Flex>
            </Box>

            <Box 
              bg={`${bgColor}15`} 
              p={6} 
              borderRadius="xl" 
              borderLeft="4px solid" 
              borderColor={bgColor} 
            >
              <Text fontSize="sm" color="gray.600" mb={2} fontWeight="medium">
                Organisé par
              </Text>
              <Flex align="center" gap={3}>
                <Avatar.Root size="lg">
                  <Avatar.Image src={event.organizer.avatar} alt={event.organizer.name} />
                  <Avatar.Fallback bg={bgColor} color="white"> 
                    {event.organizer.name.charAt(0)}
                  </Avatar.Fallback>
                </Avatar.Root>
                <Box>
                  <Text fontWeight="bold" fontSize="lg" color="gray.800">
                    {event.organizer.name}
                  </Text>
                  <Link href={`/profile/${event.organizer.id}`}>
                    <Text 
                      color={bgColor} 
                      fontSize="sm" 
                      _hover={{ textDecoration: "underline" }}
                    >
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
              <Box 
                bg="white" 
                p={6} 
                borderRadius="xl" 
                borderWidth="1px"
                borderColor="gray.200"
                boxShadow="md"
                mb={4}
              >
                <Heading size="md" mb={4} color="gray.800">
                  Inscription
                </Heading>

                {spotsLeft > 0 ? (
                  <>
                    <Text color="green.600" fontWeight="bold" fontSize="lg" mb={2}> 
                      {spotsLeft} place{spotsLeft > 1 ? "s" : ""} restante{spotsLeft > 1 ? "s" : ""}
                    </Text>
                    <Text fontSize="sm" color="gray.600" mb={4}>
                      Réservez votre place dès maintenant
                    </Text>
                    <Button 
                      bg={bgColor}      
                      color="white"    
                      size="lg" 
                      width="100%" 
                      mb={2}
                      fontWeight="bold"
                      _hover={{ opacity: 0.8 }} 
                    >
                      Participer à l'événement
                    </Button>
                    <Button 
                      variant="outline" 
                      width="100%"
                      borderColor={bgColor} 
                      color={bgColor}       
                      _hover={{ bg: `${bgColor}15` }} 
                    >
                      Partager
                    </Button>
                  </>
                ) : (
                  <>
                    <Badge bg="red.500" color="white" fontSize="md" px={3} py={1} mb={4} borderRadius="full"> 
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

              <Box 
                bg={`${bgColor}15`}   
                p={6} 
                borderRadius="xl"
                borderWidth="1px"
                borderColor={`${bgColor}40`}  
              >
                <Heading size="sm" mb={3} color="gray.800">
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
    </Box>
  )
}