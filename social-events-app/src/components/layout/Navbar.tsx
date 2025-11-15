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