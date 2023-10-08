export interface IEvent {
    eventId: number
    title: string
    description: string
    date: string
    address: string
    spot: string
    photoURL: string
    creatorId: number
    price?: number
    participants: string[]
    tags: string[]
}
