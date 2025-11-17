import { Container, Heading, Text, Box } from "@chakra-ui/react"
import Navbar from "@/components/layout/Navbar"
import EventsList from "@/components/events/EventsList"
import { mockEvents } from "@/data/mock-events"

export default function HomePage() {
  return (
    <Box bg="background.primary" minH="100vh">
      <Navbar />
      
      <Container maxW="container.xl" py={10}>
        <Box mb={8}>
          <Heading 
            size="2xl" 
            mb={3}
            bgGradient="linear(to-r, brand.500, secondary.500)"
            bgClip="text"
          >
            Découvrez les événements près de chez vous
          </Heading>
          <Text fontSize="lg" color="gray.600">
            Rejoignez des événements passionnants et rencontrez de nouvelles personnes
          </Text>
        </Box>

        <EventsList events={mockEvents} />
      </Container>
    </Box>
  )
}