export interface IEvent {
    eventId: number
    title: string
    description: string
    date: string
    address: string
    spot: string
    photoURL: string
    creatorId: number
    users: string[]
    price?: number
    tags: string[]
}
