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