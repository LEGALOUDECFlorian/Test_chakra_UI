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