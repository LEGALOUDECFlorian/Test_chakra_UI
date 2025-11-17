"use client"

import { useState } from "react"
import Link from "next/link"
import { Box, Container, Flex, Button, Heading, HStack, IconButton } from "@chakra-ui/react"
import { FiCalendar, FiUser, FiPlusCircle, FiMenu, FiX } from "react-icons/fi"
import { BRAND_COLORS } from "@/theme/index"  

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Box
      bg={BRAND_COLORS.primary}          
      color="white"
      py={4}
      boxShadow="md"
      borderBottom="3px solid"
      borderColor={BRAND_COLORS.accent}  
    >
      <Container maxW="container.xl">
        <Flex justify="space-between" align="center">
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none' }}>
            <Flex align="center" gap={2} cursor="pointer">
              <FiCalendar size={24} color="white" />
              <Heading size={{ base: "md", md: "lg" }} fontWeight="bold" color="white">
                Social Events
              </Heading>
            </Flex>
          </Link>

          {/* Menu Desktop - MASQUÉ SUR MOBILE */}
          <Flex gap={3} display={{ base: "none", md: "flex" }}>
            <Button
              bg={BRAND_COLORS.accent}   
              color="gray.800"
              _hover={{ opacity: 0.8 }}
              fontWeight="semibold"
              size="md"
            >
              <HStack gap={2}>
                <FiPlusCircle />
                <span>Créer un événement</span>
              </HStack>
            </Button>
            
            <Link href="/profile" style={{ textDecoration: 'none' }}>
              <Button 
                bg="whiteAlpha.300"
                color="white"
                _hover={{ bg: "whiteAlpha.400" }}
                fontWeight="semibold"
                size="md"
              >
                <HStack gap={2}>
                  <FiUser />
                  <span>Mon profil</span>
                </HStack>
              </Button>
            </Link>
          </Flex>

          {/* Bouton Burger - VISIBLE SUR MOBILE UNIQUEMENT */}
          <IconButton
            display={{ base: "flex", md: "none" }}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            variant="ghost"
            color="white"
            _hover={{ bg: "whiteAlpha.200" }}
            size="lg"
          >
            {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </IconButton>
        </Flex>

        {/* Menu Mobile Déroulant */}
        {isOpen && (
          <Box
            display={{ base: "block", md: "none" }}
            mt={4}
            pt={4}
            borderTop="1px solid"
            borderColor="whiteAlpha.300"
          >
            <Flex direction="column" gap={3}>
              <Button
                bg={BRAND_COLORS.accent} 
                color="gray.800"
                _hover={{ opacity: 0.8 }}
                fontWeight="semibold"
                width="full"
                size="lg"
                onClick={() => setIsOpen(false)}
              >
                <HStack gap={2} justify="start" width="full">
                  <FiPlusCircle />
                  <span>Créer un événement</span>
                </HStack>
              </Button>
              
              <Link href="/profile" style={{ textDecoration: 'none' }} onClick={() => setIsOpen(false)}>
                <Button 
                  bg="whiteAlpha.300"
                  color="white"
                  _hover={{ bg: "whiteAlpha.400" }}
                  fontWeight="semibold"
                  width="full"
                  size="lg"
                >
                  <HStack gap={2} justify="start" width="full">
                    <FiUser />
                    <span>Mon profil</span>
                  </HStack>
                </Button>
              </Link>
            </Flex>
          </Box>
        )}
      </Container>
    </Box>
  )
}