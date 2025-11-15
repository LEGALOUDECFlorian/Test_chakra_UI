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