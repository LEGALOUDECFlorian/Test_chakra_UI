"use client"

import { Event } from "@/types/event"
import { Box, Card, Image, Text, Badge, Flex, Button } from "@chakra-ui/react"
import { Avatar } from "@chakra-ui/react"
import { FiMapPin, FiCalendar } from "react-icons/fi"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import Link from "next/link"
import { getCategoryColor } from "@/theme/index"

interface EventCardProps {
  event: Event
}

export default function EventCard({ event }: EventCardProps) {
  const bgColor = getCategoryColor(event.category)

  return (
    <Card.Root 
      overflow="hidden" 
      variant="outline"
      borderColor="gray.200"
      bg="white"
      _hover={{ 
        shadow: "xl", 
        transform: "translateY(-6px)",
        borderColor: bgColor  
      }} 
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
          <Badge 
            bg={bgColor}         
            color="white"        
            fontSize="sm"
            px={3}
            py={1}
            borderRadius="full"
            fontWeight="semibold"
          >
            {event.category}
          </Badge>
          <Text fontSize="sm" color="gray.500" fontWeight="medium">
            {event.attendees}/{event.maxAttendees}
          </Text>
        </Flex>

        <Card.Title mb={2} fontSize="xl" color="gray.800">
          {event.title}
        </Card.Title>
        
        <Text 
          color="gray.600" 
          fontSize="sm" 
          lineClamp={2}
          mb={4}
          lineHeight="1.6"
        >
          {event.description}
        </Text>

        <Flex direction="column" gap={2} mb={4}>
          <Flex align="center" gap={2} color="gray.600" fontSize="sm">
            <Box color={bgColor}> 
              <FiCalendar size={16} />
            </Box>
            <Text>
              {format(event.date, "EEEE d MMMM yyyy 'à' HH:mm", { locale: fr })}
            </Text>
          </Flex>
          
          <Flex align="center" gap={2} color="gray.600" fontSize="sm">
            <Box color={bgColor}> 
              <FiMapPin size={16} />
            </Box>
            <Text>{event.location}</Text>
          </Flex>
        </Flex>

        <Flex justify="space-between" align="center" pt={4} borderTopWidth="1px" borderColor="gray.100">
          <Flex align="center" gap={2}>
            <Avatar.Root size="sm">
              <Avatar.Image src={event.organizer.avatar} alt={event.organizer.name} />
              <Avatar.Fallback bg={bgColor} color="white"> 
                {event.organizer.name.charAt(0)}
              </Avatar.Fallback>
            </Avatar.Root>
            <Text fontSize="sm" fontWeight="medium" color="gray.700">
              {event.organizer.name}
            </Text>
          </Flex>

          <Link href={`/events/${event.id}`}>
            <Button 
              bg={bgColor}     
              color="white"    
              size="sm"
              fontWeight="semibold"
              _hover={{ opacity: 0.8 }}
            >
              Voir détails
            </Button>
          </Link>
        </Flex>
      </Card.Body>
    </Card.Root>
  )
}